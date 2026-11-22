---
sidebar_position: 0.00021
---

# Whisper

The API speaks the `/asr` API of the
[whisper ASR web service](https://github.com/ahmetoner/whisper-asr-webservice), which
runs Whisper models (faster-whisper) on your own machine. An NVIDIA GPU is strongly
recommended.

The SERMAS compose files run it in the `speech` profile: add `COMPOSE_PROFILES=speech`
to the `.env` next to `docker-compose.yaml`. `WHISPER_MODEL` picks the model (default
`large-v3-turbo`); the first start downloads it.

## Configure the API

```ini
STT_SERVICE=whisper
WHISPER_URL=http://172.17.0.1:9100
```

The API asks the service to skip silence, so a clip with no speech returns no text
instead of a made-up phrase.
