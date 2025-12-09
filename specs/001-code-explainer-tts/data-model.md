# Data Model: Code Explainer with Text-to-Speech

**Date**: 2025-12-06
**Feature**: 001-code-explainer-tts

## Entities

### CodeSelection

Represents the user's selected code in the editor.

| Field | Type | Description | Validation |
|-------|------|-------------|------------|
| `content` | string | The selected text | Required, non-empty |
| `languageId` | string | VS Code language identifier | Required (e.g., "typescript", "python") |
| `lineCount` | number | Number of lines selected | Must be ≤ configured max limit |
| `fileName` | string | Source file name | Optional, for context |
| `startLine` | number | Starting line number | ≥ 1 |
| `endLine` | number | Ending line number | ≥ startLine |

### Explanation

The LLM-generated explanation of the code.

| Field | Type | Description | Validation |
|-------|------|-------------|------------|
| `id` | string | Unique identifier (UUID) | Auto-generated |
| `content` | string | The explanation text | Required |
| `codeSnippet` | string | Original code (truncated for display) | First 10 lines |
| `languageId` | string | Language of the code | From selection |
| `provider` | LLMProvider | Which LLM generated this | Required |
| `model` | string | Specific model used | e.g., "gpt-4", "claude-3" |
| `createdAt` | Date | When generated | Auto-set |
| `tokenCount` | number | Tokens used (if available) | Optional |

### TTSPlaybackState

Current state of text-to-speech playback.

| Field | Type | Description | Validation |
|-------|------|-------------|------------|
| `status` | enum | Current playback status | "idle" | "playing" | "paused" | "error" |
| `mode` | enum | TTS tier being used | "free" | "premium" |
| `progress` | number | Playback progress (0-100) | Optional, for UI |
| `currentText` | string | Text being read | The explanation content |
| `error` | string | Error message if status=error | Optional |

### LLMProviderConfig

Configuration for an LLM provider.

| Field | Type | Description | Validation |
|-------|------|-------------|------------|
| `type` | enum | Provider type | "openai" | "anthropic" | "openrouter" |
| `apiKey` | string | API key (stored encrypted) | Required for use |
| `model` | string | Model identifier | Provider-specific default |
| `baseUrl` | string | API endpoint | Optional, for custom endpoints |

### TTSConfig

User's TTS preferences.

| Field | Type | Description | Validation |
|-------|------|-------------|------------|
| `mode` | enum | Preferred TTS mode | "free" | "premium" |
| `elevenLabsApiKey` | string | ElevenLabs API key (encrypted) | Required for premium |
| `elevenLabsVoiceId` | string | Selected voice ID | Optional, uses default |
| `elevenLabsVoiceName` | string | Display name of voice | For settings UI |
| `speed` | number | Playback speed multiplier | 0.5 - 2.0, default 1.0 |

### Voice

Available TTS voice option.

| Field | Type | Description | Validation |
|-------|------|-------------|------------|
| `id` | string | Voice identifier | Required |
| `name` | string | Display name | Required |
| `provider` | enum | Source of voice | "system" | "elevenlabs" |
| `previewUrl` | string | Sample audio URL | Optional (ElevenLabs only) |
| `labels` | string[] | Voice characteristics | e.g., ["male", "american"] |

### ExtensionSettings

User-configurable extension settings (via VS Code configuration).

| Field | Type | Default | Description |
|-------|------|---------|-------------|
| `llmProvider` | enum | "openai" | Active LLM provider |
| `llmModel` | string | (provider default) | Model to use |
| `ttsMode` | enum | "free" | Preferred TTS mode |
| `maxLineLimit` | number | 500 | Max lines for code selection |
| `elevenLabsVoice` | string | (ElevenLabs default) | Selected premium voice |
| `showLineWarning` | boolean | true | Warn when limit > 500 |

## Relationships

```
┌─────────────────┐         ┌─────────────────┐
│  CodeSelection  │────────▶│   Explanation   │
└─────────────────┘  1:1    └─────────────────┘
                                    │
                                    │ 1:1
                                    ▼
                            ┌─────────────────┐
                            │ TTSPlaybackState│
                            └─────────────────┘

┌─────────────────┐         ┌─────────────────┐
│ExtensionSettings│────────▶│LLMProviderConfig│
└─────────────────┘  1:1    └─────────────────┘
        │
        │ 1:1
        ▼
┌─────────────────┐         ┌─────────────────┐
│   TTSConfig     │────────▶│     Voice       │
└─────────────────┘  1:N    └─────────────────┘
```

## State Transitions

### TTSPlaybackState.status

```
                    ┌──────────────────────┐
                    ▼                      │
    ┌─────┐    ┌─────────┐    ┌────────┐   │
    │idle │───▶│ playing │───▶│ paused │───┘
    └─────┘    └─────────┘    └────────┘
       ▲            │              │
       │            ▼              │
       │       ┌─────────┐         │
       └───────│  error  │◀────────┘
               └─────────┘

Transitions:
- idle → playing: User clicks Play
- playing → paused: User clicks Pause
- playing → idle: Playback completes OR user clicks Stop
- playing → error: TTS failure
- paused → playing: User clicks Resume
- paused → idle: User clicks Stop
- error → idle: User dismisses error OR clicks Stop
```

### Explanation Generation Flow

```
┌────────────┐   select    ┌────────────┐   validate   ┌────────────┐
│  No Code   │───────────▶ │  Selected  │────────────▶ │ Validated  │
└────────────┘             └────────────┘              └────────────┘
                                                              │
                                                              │ send to LLM
                                                              ▼
┌────────────┐   display   ┌────────────┐   receive    ┌────────────┐
│  Displayed │◀────────────│  Received  │◀─────────────│ Generating │
└────────────┘             └────────────┘              └────────────┘
                                │
                                │ on error
                                ▼
                          ┌────────────┐
                          │   Error    │
                          └────────────┘
```

## Validation Rules

### CodeSelection
- `content` must not be empty after trimming whitespace
- `lineCount` must be ≤ `ExtensionSettings.maxLineLimit`
- If `lineCount` exceeds limit, reject with message showing current limit

### LLMProviderConfig
- `apiKey` must be non-empty to use provider
- `apiKey` validated on save via test API call

### TTSConfig
- If `mode` is "premium", `elevenLabsApiKey` must be set
- `speed` clamped to 0.5-2.0 range

### ExtensionSettings
- If `maxLineLimit` > 500, show warning in settings UI
- `maxLineLimit` minimum is 10, maximum is 5000
