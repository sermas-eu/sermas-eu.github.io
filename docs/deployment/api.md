---
sidebar_position: 0.010
---

# API variables

The API reads its configuration from environment variables. This page is generated
from [sermas.defaults.ts](https://github.com/sermas-eu/sermas-api/blob/main/libs/sermas/sermas.defaults.ts)
in sermas-api by `scripts/api-env.mjs`;
do not edit it by hand.

#### AUTH_PROVIDER

local (default): the API issues its own tokens (single instance, no user management; clients and the admin from env, a signing key kept across restarts); keycloak: a Keycloak realm the API administers (default: `local`)

#### AUTH_LOCAL_CLIENTS

with AUTH_PROVIDER=local, extra service clients as name:secret, comma separated (system clients if listed in AUTH_KEYCLOAK_SYSTEM_CLIENT_ID) (default: ``)

#### AUTH_LOCAL_TOKEN_TTL_SEC

with AUTH_PROVIDER=local, access token lifetime in seconds (12h, as the Keycloak realm: the kiosk does not refresh its app token) (default: `43200`)

#### AUTH_LOCAL_REFRESH_TTL_SEC

with AUTH_PROVIDER=local, refresh token lifetime in seconds (default: `43200`)

#### AUTH_LOCAL_SIGNING_KEY

with AUTH_PROVIDER=local, the token signing key as a PEM private key (newlines may be escaped as \\n). Empty: a key generated once and kept in AUTH_LOCAL_SIGNING_KEY_FILE (default: ``)

#### AUTH_LOCAL_SIGNING_KEY_FILE

with AUTH_PROVIDER=local and no AUTH_LOCAL_SIGNING_KEY, where the generated key is kept so tokens survive a restart. Empty: sermas-auth-local-key.pem in the OS temp directory (default: ``)

#### IMPORT_USER

default user used when importing apps (default: `admin`)

#### API_URL

public API url (default: `'http:`)

#### API_URL_INTERNAL

Internal API url (default: `'http:`)

#### MONGODB_URI

mongodb connection url (default: `'mongodb:`)

#### AUTH_KEYCLOAK_URL

set the keycloack endpoint URL (default: `'http:`)

#### AUTH_KEYCLOAK_FRONTEND_URL

set the keycloack realm frontend URL (default: ``)

#### AUTH_KEYCLOAK_ISSUERS

Accepted token issuers, comma separated. Empty means the realm URL under AUTH_KEYCLOAK_FRONTEND_URL, or AUTH_KEYCLOAK_URL (default: ``)

#### AUTH_KEYCLOAK_SKIP_HEALTHCHECK

Skip /health endpoint checks on startup (default: `0`)

#### AUTH_KEYCLOAK_ADMIN_URL

set the keycloack admin URL. Required from keycloak v26.x (default: `'http:`)

#### AUTH_KEYCLOAK_REALM

set the keycloack realm (default: `sermas-local`)

#### AUTH_KEYCLOAK_CLIENT_ID

set the keycloack client ID used for administrative purposes (default: `platform`)

#### KEYCLOAK_WAIT_SEC

how long the API waits at start for Keycloak to answer (default: `180`)

#### AUTH_KEYCLOAK_SECRET

set the keycloack client password used for administrative purposes (default: `platform`)

#### SHOW_KEYCLOAK_LOGS

show verbose logging related to keycloak authentication for API endpoints (default: `0`)

#### ADMIN_SERVICE_ACCOUNT_USERNAME

set the keycloack admin user (default: `admin`)

#### ADMIN_SERVICE_ACCOUNT_PASSWORD

set the keycloack admin password (default: `admin`)

#### AUTH_KEYCLOAK_ADMIN_CLIENT_ID

set the admin client used for keycloak configuration (default: `admin-cli`)

#### AUTH_KEYCLOAK_ADMIN_REALM

set the admin realm used for keycloak configuration (default: `master`)

#### AUTH_KEYCLOAK_SYSTEM_CLIENT_ID

Additonal system clients, separated by comma (default: ``)

#### AUTH_KEYCLOAK_KIOSK_CLIENT_ID

the kiosk's client: it may only mint app tokens (POST /platform/token) for AUTH_KEYCLOAK_KIOSK_APP_CLIENTS, nothing else (default: `kiosk`)

#### AUTH_KEYCLOAK_KIOSK_CLIENT_SECRET

its secret; empty: the client is not created (default: ``)

#### AUTH_KEYCLOAK_KIOSK_APP_CLIENTS

the app clients the kiosk may mint tokens for (default: `avatar,robot`)

#### MQTT_URL

the mqtt service url (default: `mqtt`)

#### REDIS_URL

the redis service url, used for caching (default: `'redis:`)

#### CACHE_TTL_SEC

default cache time to live (default: `24 * 60 * 60`)

#### MINIO_URL

Url to Minio service or S3 compatible system (default: `'http:`)

#### MINIO_ACCESSKEY

Minio Access key (default: `minioadmin`)

#### MINIO_SECRETKEY

Minio Secret key (default: `minioadmin`)

#### REPOSITORY_BUCKET

Minio bucket (default: `sermas-repository`)

#### REPOSITORY_BUCKET_REGION

Minio region (default: ``)

#### SPEECHBRAIN_URL

Url to the speechbrain service (for audio detection) (default: `'http:`)

#### FORCE_LANGUAGE

default language to use if not provided, it will be used to translate messages or select a TTS model (default: `en-GB`)

#### IMPORT_USERS_FILENAME

path to the users.json file (default: `${getConfigPath()}/users.json`)

#### ADMIN_USER

default admin username (default: `admin`)

#### ADMIN_PASSWORD

default admin password (with AUTH_PROVIDER=local a default value disables the admin login) (default: `admin`)

#### ASYNCAPI_PUBLIC_URL

public URL path to mqtt over websocket (default: `/mqtt`)

#### OPENAPI_PUBLIC_URL

default path to the open api endpoint (default: `/`)

#### MODULES_IMPORT_PATH

path to the modules.json file (default: `${getConfigPath()}/modules.json`)

#### WAKE_WORDS

wake words for the avatar (default: `Hello,Hi,Good morning,Ciao`)

#### CHROMA_URL

Url to chroma DB (default: `'http:`)

#### DEFAULT_MODEL_PATH

Minio based path to the default avatar glb model (default: ``)

#### DEFAULT_BACKGROUND_PATH

Minio based path to the default background for the kiosk (default: ``)

#### TRANSLATION_SERVICE

Provider name to translate messages (default: `openai`)

#### STT_SERVICE

Service for Speech to Text: google, azure, whisper or http. Each needs its own setup. (default: `whisper`)

#### WHISPER_URL

URL of a whisper ASR web service, used when STT_SERVICE=whisper (default: ``)

#### STT_HTTP_URL

Base URL of a generic HTTP speech service (POST /v1/transcribe), used when STT_SERVICE=http (default: ``)

#### STT_GOOGLE_IMPROVED_RECOGNITION

List of short words that need better recognition when using GOOGLE as STT (default: `si,no,ok,fatto,sì,yes,done,continue,wait`)

#### STT_AZURE_KEY

Azure subscription key (default: ``)

#### STT_AZURE_REGION

Azure region (default: ``)

#### TTS_SERVICE

Service for Text to Speech: google, azure, openai (any OpenAI-compatible /v1/audio/speech, such as a local Kokoro) or http (a generic HTTP speech service). An avatar may override it. (default: `google`)

#### GOOGLE_TTS_MODEL_TYPE

Preferred Google TTS model type (such as Journey, Neural, Wavenet or Standard). See https://cloud.google.com/text-to-speech/docs/voices (default: `Journey`)

#### TTS_OPENAI_BASEURL

Base URL of the OpenAI-compatible speech API, used when TTS_SERVICE=openai. Empty means api.openai.com (default: ``)

#### TTS_OPENAI_API_KEY

API key for TTS_OPENAI_BASEURL (default: ``)

#### TTS_OPENAI_MODEL

Speech model name (default: `tts-1`)

#### TTS_OPENAI_VOICE

Default voice (default: `alloy`)

#### TTS_OPENAI_VOICES

Voices per language and gender, as `<lang>[-<gender>]=<voice>` separated by commas (it-F=if_sara,it-M=im_nicola,en=af_heart). An avatar's tts.model overrides them (default: ``)

#### TTS_HTTP_URL

Base URL of a generic HTTP speech service (POST /v1/synthesize, answering WAV), used when TTS_SERVICE=http (default: ``)

#### TTS_HTTP_LANGUAGES

Languages the TTS_HTTP_URL service speaks, comma-separated two-letter codes. Any other language fails (default: `it,en`)

#### TTS_HTTP_VOICE

Default voice id; empty means the service default (default: ``)

#### TTS_HTTP_VOICES

Voices per language and gender, as for TTS_OPENAI_VOICES. An avatar's tts.model overrides them (default: ``)

#### TTS_AZURE_KEY

Azure subscription key (default: ``)

#### TTS_AZURE_REGION

Azure region (default: ``)

#### LLM_SERVICE

LLM service to use. Only `openai` is supported: any OpenAI-compatible endpoint (OpenAI, LiteLLM, vLLM, ...) selected with OPENAI_BASEURL (default: `openai`)

#### LLM_SERVICE_CHAT

LLM service to use for textual chat in format provider/model. If not provided will use LLM_SERVICE (optional, no default)

#### LLM_SERVICE_TOOLS

LLM service to use for tools matching in format provider/model. If not provided will use LLM_SERVICE (optional, no default)

#### LLM_SERVICE_SENTIMENT

LLM service to use for sentiment analysis in format provider/model. If not provided will use LLM_SERVICE (optional, no default)

#### LLM_SERVICE_TASKS

LLM service to use for task management in format provider/model. If not provided will use LLM_SERVICE (optional, no default)

#### LLM_SERVICE_INTENT

LLM service to use for intent detection in format provider/model. If not provided will use LLM_SERVICE (optional, no default)

#### LLM_SERVICE_TRANSLATION

LLM service to use for translation and rephrasing in format provider/model. If not provided will use LLM_SERVICE (optional, no default)

#### LLM_PRINT_PROMPT

Print prompts to console for debug purposes (default: `0`)

#### LLM_PRINT_RESPONSE

Print LLM response to console for debug purposes (default: `0`)

#### LLM_EMBEDDINGS_SERVICE

Embedding service to use (default: `openai`)

#### LLM_EMBEDDINGS_BINARY_QUANTIZATION

Enable binary quantization for embeddings (default: `0`)

#### LLM_TEMPERATURE

determines how "creative" the model is. Min is 0 (default: `0.3`)

#### LLM_TOP_P

only the most probable tokens which cumulative probability reaches top_p are used for next token sampling (default: `0.3`)

#### LLM_REASONING_EFFORT

reasoning_effort sent to reasoning models (none, minimal, low, medium, high). Empty leaves the model default. Thinking delays the first spoken word: `none` cut it from ~17s to ~1s on a local reasoning model (default: ``)

#### LLM_EXPLAIN

Ask the chat model to explain its filter, intent and tool decisions, for debugging. The explanations are logged and delay the answer (default: `0`)

#### LLM_DISABLE_SUMMARY

when equals to '1', summarization is not used and the full conversation history is passed to the LLM instead (default: `0`)

#### OPENAI_BASEURL

Base URL of the OpenAI-compatible endpoint, e.g. http://litellm:4000/v1. Empty uses api.openai.com (default: ``)

#### OPENAI_API_KEY

API key for OPENAI_BASEURL (default: ``)

#### OPENAI_EMBEDDINGS_BASEURL

Base URL for embeddings, when they come from a different endpoint. Empty uses OPENAI_BASEURL (default: ``)

#### OPENAI_EMBEDDINGS_API_KEY

API key for OPENAI_EMBEDDINGS_BASEURL. Empty uses OPENAI_API_KEY (default: ``)

#### OPENAI_EMBEDDINGS_MODEL

OpenAi Embedding model (default: `text-embedding-3-small`)

#### OPENAI_CHAT_MODELS

Supported chat models from OpenAI. Leave empty to allow all available. (default: ``)

#### OPENAI_MODEL

Default OpenAI model used as fallback (default: `gpt-4o`)

#### DATASET_ENABLED

Enable data logging (default: `0`)

#### DATASET_BUCKET

Data logger bucket name (default: `sermas-dataset`)

#### SSML_GENERATE

Enable empathic LLM-generated SSML for TTS (default: `0`)

#### SSML_PRINT

Log generated SSML content (default: `0`)

#### AZURE_KEY

Azure subscription key (used as fallback to more specific ones) (default: ``)

#### AZURE_REGION

Azure region (used as fallback to more specific ones) (default: ``)

#### CLEAR_CACHE_ON_START

Clear LLM cache at startup (default: `1`)

#### LLM_CACHE_ENABLED

Enable or disable LLM caching features (default: `1`)

#### SPEAKER_VERIFICATION

enables speaker verifiaction by comparing audio embeddings (default: `1`)

#### SPEAKER_RESET_AFTER_DROPS

dropped voice turns in a row that reset the session's voice signature; 0 never resets it (default: `2`)

#### STT_MIN_DURATION_MS

voice clips shorter than this are dropped before STT (no-speech) (default: `250`)

#### STT_MIN_RMS_DBFS

voice clips quieter than this RMS level (dBFS) are dropped before STT (no-speech) (default: `-55`)

#### DIALOGUE_KNOWLEDGE_RESULTS

document chunks (paragraphs) given to the chat for each message (default: `8`)

#### DIALOGUE_NOISY_THRESHOLD

dropped voice turns in a row that make the avatar suggest the keyboard; 0 disables it (default: `3`)

#### DIALOGUE_NOISY_WINDOW_SEC

the window, in seconds, in which those dropped turns are counted (default: `60`)

#### DIALOGUE_NOISY_COOLDOWN_SEC

minimum seconds between two keyboard suggestions in a session; a second one also needs an answered turn in between (default: `120`)

#### MIN_EMBEDDINGS_NUMBER

set the minimum number of audio samples to use for creating speaker embedding (default: `3`)

#### SPEECH_SIMILARITY_THRESHOLD

value used for comparing embedding, same speaker if above threshold (default: `0.25`)

#### SPEECH_VERIFY_TIMEOUT_MSEC

timeout for speaker verification request (default: `1000`)

#### SENTIMENT_ANALYSIS

enable or disable sentiment analysis over text and audio input (default: `0`)

#### ENABLE_EMOTION_RECOGNITION

Enables the emotion recognition tracker, for research purposes (default: `0`)

#### SESSION_EXPIRATION_SEC

session expiration time in seconds (default: `5 * 60`)
