# Чужие материалы

Лицензия MIT из файла `LICENSE` на них не распространяется.

## Шрифт

Golos Text, `site/fonts/`. SIL Open Font License 1.1, текст в `site/fonts/OFL.txt`.

## Озвучка

Файлы `site/voice/*.mp3` созданы синтезом речи [Supertonic 3](https://github.com/supertone-inc/supertonic) через [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx). Сама модель в репозиторий не входит. Её код под MIT, а модель под лицензией [OpenRAIL-M](https://huggingface.co/Supertone/supertonic-3/blob/main/LICENSE), в ней есть список запрещённых применений. Прочитай его перед тем, как использовать озвучку в своём проекте.

## Модели на сервере

Сайт обращается к Workers AI: `@cf/google/gemma-4-26b-a4b-it` (разговор) и `@cf/openai/whisper-large-v3-turbo` (распознавание речи). В репозитории их нет, действуют условия Cloudflare и авторов моделей.
