# Чужие материалы

Лицензия MIT из файла `LICENSE` на них не распространяется.

## Шрифт

Golos Text, `site/fonts/`. SIL Open Font License 1.1, текст в `site/fonts/OFL.txt`.

## Озвучка

Файлы `site/voice/*.mp3` созданы синтезом речи [Piper](https://github.com/rhasspy/piper) через [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx). Сами модели в репозиторий не входят.

| Голос | На чём обучен | Лицензия данных |
| --- | --- | --- |
| `es_ES-davefx-medium`, основной | записи davefx | CC0 |
| `es_ES-sharvard-medium`, собеседник | [Sharvard Corpus](https://datashare.ed.ac.uk/handle/10283/574) | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |

**Ограничение.** Обе модели дообучены на основе английского голоса lessac. Лицензия его исходных записей запрещает коммерческое использование, и нет ясного ответа, действует ли запрет на производные голоса ([обсуждение](https://github.com/rhasspy/piper/discussions/271)). Поэтому считай озвучку пригодной только для некоммерческих проектов. Для коммерческого замени её: `tools/voice.py` запишет все фразы другим голосом.

## Модели на сервере

Сайт обращается к Workers AI: `@cf/google/gemma-4-26b-a4b-it` (разговор) и `@cf/openai/whisper-large-v3-turbo` (распознавание речи). В репозитории их нет, действуют условия Cloudflare и авторов моделей.
