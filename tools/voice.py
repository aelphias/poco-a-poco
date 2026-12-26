"""Озвучка сайта: записывает все фразы курса в site/voice/ и указатель site/voice.js.

Запуск из корня репозитория:
  pip install 'sherpa-onnx<2' numpy    (с версии 2 нет разбора испанского текста)
  python3 tools/voice.py ПАПКА_С_МОДЕЛЯМИ

В папке должны лежать распакованные архивы с https://github.com/k2-fsa/sherpa-onnx/releases :
  tts-models: vits-piper-es_ES-davefx-medium (основной голос, CC0),
              vits-piper-es_ES-sharvard-medium (собеседник, CC BY 3.0, автор указан в разделе «Ещё»);
  asr-models: sherpa-onnx-nemo-fast-conformer-ctc-en-de-es-fr-14288 (проверка на слух).
Каждую запись распознаёт вторая модель. Если услышано другое, фраза записывается заново, до 8 раз.
Остаток печатается списком: эти фразы нужно послушать человеку.
"""
import difflib, glob, hashlib, json, pathlib, re, subprocess, sys, unicodedata
from concurrent.futures import ThreadPoolExecutor
import numpy as np
import sherpa_onnx as so

ROOT = pathlib.Path(__file__).resolve().parent.parent
MODELS = pathlib.Path(sys.argv[1])
TRIES = 8
CARRIER = "Ahora voy a decir en español la palabra siguiente."


def find(pattern):
    hits = glob.glob(str(MODELS / "**" / pattern), recursive=True)
    if not hits:
        sys.exit(f"Не найдено: {pattern}")
    return hits[0]


def voice(name):
    model = pathlib.Path(find(f"es_ES-{name}-medium.onnx"))
    v = so.OfflineTtsVitsModelConfig(model=str(model), tokens=str(model.parent / "tokens.txt"), data_dir=str(model.parent / "espeak-ng-data"))
    return so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(vits=v, num_threads=1)))


def plain(s):
    s = unicodedata.normalize("NFD", s.lower())
    return re.sub(r"[^a-z0-9 ]", "", "".join(c for c in s if not unicodedata.combining(c))).strip()


def squash(s):
    """Омофоны и пробелы не считаем ошибкой: важно, что слышно, а не как записано."""
    s = plain(s).replace(" ", "")
    for a, b in (("ch", "C"), ("h", ""), ("v", "b"), ("ll", "y"), ("qu", "k"), ("ce", "ze"), ("ci", "zi"), ("ge", "je"), ("gi", "ji"), ("c", "k"), ("x", "s")):
        s = s.replace(a, b)
    return s


def tidy(x, rate):
    x = np.asarray(x, dtype=np.float32)
    loud = np.flatnonzero(np.abs(x) > 0.004 * np.abs(x).max())
    x = x[max(0, loud[0] - rate // 14): loud[-1] + rate // 8]
    n = rate // 100
    x[:n] *= np.linspace(0, 1, n); x[-n:] *= np.linspace(1, 0, n)
    rms = np.sqrt(np.mean(x[np.abs(x) > 0.02 * np.abs(x).max()] ** 2))
    x = x * min(0.12 / rms, 0.95 / np.abs(x).max())
    return np.concatenate([np.zeros(rate // 20, np.float32), x, np.zeros(rate // 10, np.float32)])


def mp3(x, rate):
    return subprocess.run(["ffmpeg", "-v", "error", "-f", "f32le", "-ar", str(rate), "-ac", "1", "-i", "-", "-b:a", "48k", "-write_xing", "0", "-map_metadata", "-1", "-f", "mp3", "-"], input=x.astype("<f4").tobytes(), stdout=subprocess.PIPE, check=True).stdout


def main():
    packs = json.loads(subprocess.run(["node", str(ROOT / "tools/voice-texts.mjs")], stdout=subprocess.PIPE, check=True).stdout)
    asr_model = find("*fast-conformer-ctc-en-de-es-fr*/model.onnx")
    pool = []
    for _ in range(4):
        pool.append((voice("davefx"), voice("sharvard"), so.OfflineRecognizer.from_nemo_ctc(model=asr_model, tokens=str(pathlib.Path(asr_model).parent / "tokens.txt"), num_threads=1)))

    def one(job):
        slot, items = job
        main_v, other_v, asr = pool[slot]
        done = []
        c = main_v.generate(CARRIER, sid=0, speed=0.95)
        carrier = np.concatenate([tidy(c.samples, c.sample_rate), np.zeros(c.sample_rate // 5, np.float32)])
        for p, i, t, v in items:
            # Отдельное слово модель распознаёт плохо, поэтому для проверки ставим перед ним известную фразу.
            short = len(t.split()) < 4
            base = t[0].upper() + t[1:]
            ways = [base] if t[-1] in ".?!" else [base + ".", base + "...", f"¡{base}!"]
            best = None
            for n in range(TRIES):
                tts, sid = (other_v, 1) if v == "b" else (main_v, 0)
                a = tts.generate(ways[n % len(ways)], sid=sid, speed=0.88)
                x = tidy(a.samples, a.sample_rate)
                s = asr.create_stream(); s.accept_waveform(a.sample_rate, np.concatenate([carrier, x]) if short else x); asr.decode_stream(s)
                heard = re.sub(r"^.*?siguiente\W*", "", s.result.text, flags=re.I) if short else s.result.text
                score = difflib.SequenceMatcher(None, squash(t), squash(heard)).ratio()
                if best is None or score > best[0]:
                    best = (score, heard, x, a.sample_rate)
                if score == 1:
                    break
            done.append((p, i, t, best[0], best[1], mp3(best[2], best[3]), len(best[2]) / best[3]))
        return done

    # Готовые записи сохраняются, записываются только новые фразы. Чтобы перезаписать всё, добавь --all.
    old, js = {}, ROOT / "site/voice.js"
    if js.exists() and "--all" not in sys.argv:
        was = json.loads(re.search(r"const VOICE = (\{.*\});", js.read_text(encoding="utf-8")).group(1))
        raw = {n: (ROOT / f"site/voice/lesson-{n}.mp3").read_bytes() for n in {v[0] for v in was.values()}}
        old = {t: raw[n][at:at + size] for t, (n, at, size) in was.items()}
    every = [(p, i, e["t"], e["v"]) for p, es in enumerate(packs) for i, e in enumerate(es)]
    flat = [x for x in every if x[2] not in old]
    with ThreadPoolExecutor(4) as ex:
        got = [r for rs in ex.map(one, [(k, flat[k::4]) for k in range(4)]) for r in rs]
    got += [(p, i, t, 1, "", old[t], len(old[t]) / 6000) for p, i, t, _ in every if t in old]
    got.sort(key=lambda r: r[:2])
    out = ROOT / "site/voice"; out.mkdir(exist_ok=True)
    index, stamps = {}, {}
    for p in range(len(packs)):
        buf = b""
        for _, _, t, _, _, data, _ in (r for r in got if r[0] == p):
            index[t] = [p + 1, len(buf), len(data)]; buf += data
        (out / f"lesson-{p + 1}.mp3").write_bytes(buf)
        stamps[p + 1] = hashlib.sha256(buf).hexdigest()[:8]
    (ROOT / "site/voice.js").write_text("// Создаёт tools/voice.py. Фраза: [урок, начало в файле voice/lesson-N.mp3, длина в байтах].\nconst VOICE = " + json.dumps(index, ensure_ascii=False, separators=(",", ":")) + ";\n// Версии файлов: по ним телефон понимает, что запись обновилась.\nconst VOICE_V = " + json.dumps(stamps) + ";\nif (typeof module !== \"undefined\") module.exports = { VOICE, VOICE_V };\n", encoding="utf-8")
    bad = sorted((r for r in got if r[3] < 1), key=lambda r: r[3])
    print(f"Фраз: {len(got)}, записано сейчас: {len(flat)}, из них не распознано точно: {len(bad)}")
    for r in bad:
        print(f"{r[3]:.2f} [{r[0] + 1}] {r[2]} | {r[4]}")


main()
