# Implementation Plan: Code Explainer with Text-to-Speech

**Branch**: `001-code-explainer-tts` | **Date**: 2025-12-06 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-code-explainer-tts/spec.md`

## Summary

A VS Code extension that enables developers to select code and receive LLM-powered explanations displayed in a dedicated side panel, with text-to-speech playback supporting both free (system TTS) and premium (ElevenLabs) tiers. The extension uses a provider-agnostic LLM architecture supporting OpenAI, Anthropic Claude, and OpenRouter.

## Technical Context

**Language/Version**: TypeScript 5.x (VS Code extension standard)
**Primary Dependencies**:
- `@vscode/api` - VS Code Extension API
- `openai` - OpenAI-compatible API client (works with OpenRouter)
- `@anthropic-ai/sdk` - Anthropic Claude SDK
- `elevenlabs` - ElevenLabs TTS SDK
- `say` or Web Speech API - System TTS fallback

**Storage**:
- VS Code SecretStorage API for API keys (encrypted)
- VS Code Configuration API for user preferences

**Testing**: Jest with @vscode/test-electron for extension testing
**Target Platform**: VS Code 1.85+ (cross-platform: Windows, macOS, Linux)
**Project Type**: Single VS Code extension
**Performance Goals**:
- Code explanation: <10 seconds for selections under 100 lines
- Free TTS playback start: <2 seconds
- Premium TTS playback start: <5 seconds

**Constraints**:
- Must work offline for Free TTS (after explanation generated)
- User-configurable line limit (default 500, warn if set higher)
- Secure API key storage required

**Scale/Scope**: Individual developer tool, single-user context

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

No project-specific constitution defined. Following VS Code extension best practices:
- [x] Extension manifest (package.json) properly configured
- [x] Activation events scoped appropriately
- [x] Commands registered with unique identifiers
- [x] Settings use contribution points
- [x] Secrets stored via SecretStorage API
- [x] Webview/Panel follows VS Code UX guidelines

## Project Structure

### Documentation (this feature)

```text
specs/001-code-explainer-tts/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output
└── tasks.md             # Phase 2 output (/speckit.tasks)
```

### Source Code (repository root)

```text
src/
├── extension.ts              # Extension entry point, activation
├── commands/
│   ├── explainCode.ts        # Explain Code command handler
│   └── ttsControls.ts        # TTS playback commands
├── providers/
│   ├── llm/
│   │   ├── index.ts          # LLM provider factory
│   │   ├── openai.ts         # OpenAI provider
│   │   ├── anthropic.ts      # Anthropic provider
│   │   └── openrouter.ts     # OpenRouter provider
│   └── tts/
│       ├── index.ts          # TTS provider factory
│       ├── systemTts.ts      # Free system TTS
│       └── elevenlabs.ts     # Premium ElevenLabs TTS
├── panels/
│   └── ExplanationPanel.ts   # Side panel webview
├── services/
│   ├── configService.ts      # Settings management
│   └── secretService.ts      # API key storage
└── utils/
    ├── codeSelection.ts      # Selection validation, line counting
    └── errors.ts             # Error handling utilities

tests/
├── unit/
│   ├── providers/
│   │   ├── llm.test.ts
│   │   └── tts.test.ts
│   └── services/
│       └── configService.test.ts
├── integration/
│   └── extension.test.ts
└── fixtures/
    └── sampleCode/

.vscode/
├── launch.json               # Extension debug config
└── tasks.json                # Build tasks

package.json                  # Extension manifest
tsconfig.json                 # TypeScript config
webpack.config.js             # Bundling config
```

**Structure Decision**: Single VS Code extension project with modular provider pattern for LLM and TTS abstraction. Webview-based side panel for explanation display with integrated TTS controls.

## Complexity Tracking

No constitution violations to justify.
