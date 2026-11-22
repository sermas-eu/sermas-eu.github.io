---
sidebar_position: 0.00022
---

# OpenAI-compatible TTS

`TTS_SERVICE=openai` sends speech requests to any server that implements OpenAI's
`/v1/audio/speech`: OpenAI itself, or a local one such as
[Kokoro](https://github.com/remsky/Kokoro-FastAPI).

## Local, with Kokoro

The SERMAS compose files run Kokoro in the `speech` profile (NVIDIA GPU): add
`COMPOSE_PROFILES=speech` to the `.env` next to `docker-compose.yaml`, then:

```ini
TTS_SERVICE=openai
TTS_OPENAI_BASEURL=http://172.17.0.1:8880/v1
TTS_OPENAI_MODEL=kokoro
TTS_OPENAI_VOICE=af_heart
# voice per language and gender, `<lang>[-<gender>]=<voice>`
TTS_OPENAI_VOICES=it-F=if_sara,it-M=im_nicola,en-F=af_heart,en-M=am_adam
```

## OpenAI

```ini
TTS_SERVICE=openai
TTS_OPENAI_API_KEY=...
TTS_OPENAI_MODEL=tts-1
TTS_OPENAI_VOICE=alloy
```

An avatar's `tts.model` overrides the voice. Streaming models are not supported.
