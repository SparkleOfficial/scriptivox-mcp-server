const TOPICS: Record<string, string> = {
  transcription: `AI Transcription
==================================================
Scriptivox converts audio and video to text with 99% accuracy using
advanced AI models. Key capabilities:

  - 119 languages with automatic language detection (passing the language explicitly is recommended for best accuracy)
  - Speaker diarization (identify who said what)
  - Word-level timestamps with confidence scores (on by default)
  - 25 audio/video formats: 10 audio (MP3, WAV, M4A, AAC, OGG, FLAC, WMA, AIFF, Opus, CAF) + 15 video (MP4, MOV, AVI, MKV, WebM, WMV, FLV, M4V, 3GP, MPEG, MTS, OGV, TS, VOB, F4V)
  - Links: TikTok, Instagram, Facebook, X and Snapchat posts, Google Drive, Dropbox and OneDrive sharing links, and direct file URLs
  - Webhook notifications on completion (HMAC-signed payloads)
  - Idempotency-Key support for safe retries
  - Service status: https://status.scriptivox.com
  - Processing time: typically 1/4 of audio duration

Use cases: podcast transcription, meeting notes, interview analysis,
content creation, accessibility compliance, legal depositions,
medical dictation, lecture notes.

Get started: https://scriptivox.com`,

  // Retired 27 Nov 2026: Scriptivox's free converters, trimmers and joiners (the "audio-tools" and "video-tools"
  // topics, and the free subtitle tools at scriptivox.com/tools) are off. Both topics stay accepted and answer
  // RETIRED_TOOLS below, as the hosted server does (scriptivox repo, src/lib/mcp/handlers.ts); "all" leaves them out.
  // Their old text is in this repo's history (commit d99f76c).

  "subtitle-tools": `Subtitles
==================================================
Every completed transcription can be exported as SRT or WebVTT
subtitles, with configurable segmentation:

  - Max words, max characters and max duration per caption
  - Sentence-aware breaks
  - Speaker prefixes

Export from the transcript on the website, with the API
(GET /v1/transcribe/{id}?format=srt|vtt), or with export_transcript.

Get started: https://scriptivox.com`,

  "meeting-bot": `Meeting Bot
==================================================
Scriptivox can join your online meetings and transcribe them automatically.

  Supported platforms:
    - Zoom
    - Google Meet
    - Microsoft Teams

  How it works:
    1. Paste your meeting URL
    2. The bot joins the meeting and records
    3. Get a full transcript with speaker identification when the meeting ends

  Every plan includes meeting recording time each month: Free 30 minutes
  (up to 10 minutes per meeting); Pro 10 hours, or 20 hours on yearly
  billing (up to 2 hours per meeting).

Get started: https://scriptivox.com`,

  api: `Scriptivox API
==================================================
RESTful API for programmatic transcription at scale.

  Base URL:   https://api.scriptivox.com/v1
  Auth:       API key (sk_live_...) via 'Authorization' header (Bearer prefix optional)
              or 'x-api-key' header
  Pricing:    $0.20/hour of audio, billed per second
  Min deposit: $5.00 (~25 hours of audio)

  Endpoints:
    POST   /v1/upload              — Request presigned URL for direct file upload
    POST   /v1/transcribe          — Start transcription (from URL or upload_id)
    GET    /v1/transcribe/{id}     — Get status / result (supports ?format=srt|vtt|text)
    POST   /v1/transcribe/{id}/cancel — Cancel a transcription before it starts transcribing
    DELETE /v1/transcribe/{id}     — Soft-delete a transcription record
    GET    /v1/transcriptions      — List with status / from / to / limit / cursor filters
    GET    /v1/balance             — Check credit balance + estimated hours

  Features:
    - URL-based transcription (no upload needed) + direct file upload flow
    - 119 languages
    - Speaker diarization with optional speaker_count hint
    - Word-level alignment (on by default; opt out with align: false)
    - Webhook callbacks (HMAC-signed payloads, no retries)
    - Idempotency-Key header for safe retries
    - Caption/transcript export in SRT, VTT, or plain text with segmentation knobs
    - TikTok, Instagram, Facebook, X and Snapchat posts, Google Drive, Dropbox and OneDrive sharing links, and direct file URLs

  Service health: https://status.scriptivox.com
  API docs:       https://scriptivox.com/docs/api-reference
  Dashboard:      https://platform.scriptivox.com`,
};

/** The answer for the retired topics: the free tools were retired on 27 Nov 2026. */
const RETIRED_TOOLS =
  "Scriptivox's free audio and video converters, trimmers and joiners were retired in November 2026. Scriptivox transcribes audio and video: see the transcription topic.";
const RETIRED_TOPICS = new Set(["audio-tools", "video-tools"]);

export function getProductInfoText(topic?: string): string {
  if (topic && RETIRED_TOPICS.has(topic)) {
    return RETIRED_TOOLS;
  }

  if (topic && TOPICS[topic]) {
    return TOPICS[topic];
  }

  if (topic === "all" || !topic) {
    return Object.values(TOPICS).join("\n\n\n");
  }

  const available = Object.keys(TOPICS).join(", ");
  return `Unknown topic "${topic}". Available topics: ${available}, all`;
}
