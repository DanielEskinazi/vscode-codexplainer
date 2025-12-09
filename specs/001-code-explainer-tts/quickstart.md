# Quickstart: Code Explainer with Text-to-Speech

**Date**: 2025-12-06
**Feature**: 001-code-explainer-tts

## Prerequisites

- Node.js 18+ and npm
- VS Code 1.85+
- Git

## Setup

### 1. Clone and Install

```bash
git clone <repository-url>
cd vscode-codexplainer
npm install
```

### 2. Build the Extension

```bash
npm run compile
```

### 3. Run in Development Mode

Press `F5` in VS Code or run:

```bash
npm run watch  # In one terminal (auto-rebuild)
# Then press F5 to launch Extension Development Host
```

## Project Structure

```
src/
├── extension.ts              # Entry point
├── commands/                 # Command handlers
├── providers/
│   ├── llm/                  # LLM provider implementations
│   └── tts/                  # TTS provider implementations
├── panels/                   # Webview panel
├── services/                 # Config and secrets
└── utils/                    # Helpers

specs/001-code-explainer-tts/
├── spec.md                   # Feature specification
├── plan.md                   # Implementation plan
├── research.md               # Technology decisions
├── data-model.md             # Entity definitions
├── contracts/                # TypeScript interfaces
└── quickstart.md             # This file
```

## Configuration

### Required API Keys

1. **LLM Provider** (at least one):
   - OpenAI: Get from https://platform.openai.com/api-keys
   - Anthropic: Get from https://console.anthropic.com/
   - OpenRouter: Get from https://openrouter.ai/keys

2. **ElevenLabs** (optional, for premium TTS):
   - Get from https://elevenlabs.io/

### Extension Settings

Open VS Code Settings (`Cmd+,` / `Ctrl+,`) and search for "Code Explainer":

| Setting | Description | Default |
|---------|-------------|---------|
| `codeExplainer.llmProvider` | LLM provider to use | `openai` |
| `codeExplainer.ttsMode` | TTS mode (free/premium) | `free` |
| `codeExplainer.maxLineLimit` | Max lines for selection | `500` |
| `codeExplainer.elevenLabsVoice` | Premium voice selection | (default) |

## Usage

### Explain Code

1. Select code in the editor
2. Open Command Palette (`Cmd+Shift+P` / `Ctrl+Shift+P`)
3. Run "Code Explainer: Explain Selected Code"
4. View explanation in the side panel

### Text-to-Speech

1. After explanation appears, click **Play** button
2. Use **Pause/Resume** and **Stop** controls as needed
3. Switch between Free and Premium TTS in settings

### Keyboard Shortcuts (suggested)

```json
{
  "key": "cmd+shift+e",
  "command": "codeExplainer.explainCode",
  "when": "editorHasSelection"
}
```

## Development Tasks

### Run Tests

```bash
npm test                    # Run all tests
npm run test:unit           # Unit tests only
npm run test:integration    # Integration tests only
```

### Lint and Format

```bash
npm run lint                # ESLint check
npm run lint:fix            # Auto-fix issues
npm run format              # Prettier format
```

### Package Extension

```bash
npm run package             # Create .vsix file
```

## Key Contracts

### LLM Provider

```typescript
interface LLMProvider {
  explain(request: ExplainCodeRequest): Promise<ExplainCodeResponse>;
  validateApiKey(): Promise<ValidateKeyResult>;
  isConfigured(): boolean;
}
```

### TTS Provider

```typescript
interface TTSProvider {
  speak(request: SpeakRequest): Promise<void>;
  pause(): void;
  resume(): void;
  stop(): void;
  getVoices(): Promise<Voice[]>;
}
```

See `specs/001-code-explainer-tts/contracts/` for full interface definitions.

## Troubleshooting

### "No API key configured"

1. Open Settings
2. Search for "Code Explainer"
3. Enter your API key for the selected provider

### "System TTS not available"

- **macOS**: Should work out of the box
- **Windows**: Check Windows Speech settings
- **Linux**: Install `espeak` or `festival`

### "ElevenLabs quota exceeded"

1. Check your ElevenLabs dashboard
2. Extension will automatically fall back to free TTS

## Next Steps

After completing quickstart:

1. Review `spec.md` for full requirements
2. Check `tasks.md` for implementation tasks (run `/speckit.tasks`)
3. Follow the data model in `data-model.md`
4. Implement providers using contracts in `contracts/`
