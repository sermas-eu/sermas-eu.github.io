---
sidebar_position: 0.00002
---

# Introduction

Speech-to-text turns what the user says into text. `STT_SERVICE` in the API's
configuration picks the provider:

- [whisper](./whisper.md) (the default): a Whisper web service you run, local and free
- [google](./google.md)
- [azure](./azure.md)

Each provider needs its own setup, on its page. Every option is in
[API variables](../../deployment/api.md).

Clips that are too short or too quiet (`STT_MIN_DURATION_MS`, `STT_MIN_RMS_DBFS`) are
dropped before STT. When the provider returns no text, or the speaker check rejects the
voice, the turn is dropped too and the kiosk shows "Sorry, I didn't catch that". After
several dropped turns in a row (`DIALOGUE_NOISY_THRESHOLD`) the avatar suggests typing
instead.

Restart the API after changing the provider.
