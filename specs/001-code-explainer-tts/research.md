# Research: Code Explainer with Text-to-Speech

**Date**: 2025-12-06
**Feature**: 001-code-explainer-tts

## Technology Decisions

### 1. VS Code Extension Architecture

**Decision**: Use VS Code Extension API with Webview Panel for side panel UI

**Rationale**:
- Native VS Code integration via Extension API
- Webview allows rich HTML/CSS/JS UI for explanation display and TTS controls
- Panel persists in sidebar, matching spec requirement for dedicated side panel
- Built-in message passing between extension and webview

**Alternatives considered**:
- TreeView: Too limited for rich text display and audio controls
- Output Channel: No interactive controls, poor UX for TTS
- Quick Pick: Ephemeral, doesn't persist

### 2. LLM Provider Architecture

**Decision**: Provider pattern with unified interface, supporting OpenAI, Anthropic, and OpenRouter

**Rationale**:
- OpenAI SDK works with OpenRouter (OpenAI-compatible API)
- Anthropic requires separate SDK due to different API structure
- Factory pattern allows easy provider switching based on user config
- All providers return standardized response format

**Implementation approach**:
```typescript
interface LLMProvider {
  name: string;
  explain(code: string, language: string): Promise<string>;
  validateApiKey(): Promise<boolean>;
}
```

**Alternatives considered**:
- Single provider (OpenAI only): Less flexible, user lock-in
- LangChain: Overkill for single-purpose explanation use case
- Vercel AI SDK: Good option but adds dependency complexity

### 3. System TTS (Free Tier)

**Decision**: Use `say.js` npm package for cross-platform system TTS

**Rationale**:
- Works on Windows (SAPI), macOS (say command), Linux (espeak/festival)
- Simple API: `say.speak(text, voice, speed, callback)`
- Supports pause/resume/stop natively
- No external service dependency (works offline)

**Alternatives considered**:
- Web Speech API: Not available in VS Code extension context (no browser)
- `node-gtts`: Requires internet, defeats "free offline" purpose
- Platform-specific implementations: More code, harder to maintain

### 4. Premium TTS (ElevenLabs)

**Decision**: Use official ElevenLabs TypeScript SDK

**Rationale**:
- Official SDK with TypeScript types
- Streaming audio support for faster playback start
- Voice listing API for voice selection feature
- Handles authentication and error responses

**Implementation approach**:
- Stream audio chunks to achieve <5s playback start
- Cache voice list to avoid repeated API calls
- Graceful fallback to system TTS on failure

**Alternatives considered**:
- Direct REST API calls: More boilerplate, no streaming helpers
- Other premium TTS (Google, AWS Polly): ElevenLabs specified in requirements

### 5. Audio Playback in VS Code

**Decision**: Use `node-speaker` for extension-side audio playback

**Rationale**:
- VS Code extensions run in Node.js, not browser
- node-speaker provides cross-platform audio output
- Works with PCM audio streams from ElevenLabs
- Supports stop/pause via stream control

**Alternatives considered**:
- Webview Audio element: Requires base64 encoding, memory overhead
- System audio commands: Platform-specific, less control
- Electron's audio: Not directly accessible from extension

### 6. API Key Storage

**Decision**: Use VS Code SecretStorage API

**Rationale**:
- Built-in encrypted storage provided by VS Code
- Integrates with system keychain (macOS Keychain, Windows Credential Manager)
- Async API, handles platform differences automatically
- Required by VS Code security best practices

**Implementation**:
```typescript
const secret = context.secrets;
await secret.store('llm-api-key', apiKey);
const key = await secret.get('llm-api-key');
```

**Alternatives considered**:
- Plain text in settings: Security risk, exposes keys
- Environment variables: Not user-friendly for extension settings
- Custom encryption: Reinventing the wheel

### 7. Configuration Management

**Decision**: Use VS Code Configuration contribution points

**Rationale**:
- Native settings UI integration
- Type-safe configuration schema in package.json
- Supports workspace and user-level settings
- Built-in change notification events

**Settings schema**:
```json
{
  "codeExplainer.llmProvider": "openai|anthropic|openrouter",
  "codeExplainer.ttsMode": "free|premium",
  "codeExplainer.elevenLabsVoice": "string",
  "codeExplainer.maxLineLimit": 500,
  "codeExplainer.model": "string"
}
```

### 8. Code Selection Validation

**Decision**: Validate selection in extension, count lines, enforce limit

**Rationale**:
- Line counting is simple: `selection.split('\n').length`
- Validate before API call to save tokens/cost
- Clear error message with configured limit shown

**Edge cases handled**:
- Empty selection: Prompt user to select code
- Selection > limit: Show error with current limit
- No active editor: Show appropriate message

## Best Practices Applied

### VS Code Extension Best Practices

1. **Activation Events**: Use `onCommand:` to lazy-load extension
2. **Disposables**: Register all subscriptions for proper cleanup
3. **Progress API**: Show progress indicator during LLM calls
4. **Error Handling**: Use VS Code's `window.showErrorMessage`
5. **Webview Security**: Enable strict CSP, use nonces for scripts

### TypeScript Best Practices

1. **Strict mode**: Enable all strict TypeScript checks
2. **Interfaces over classes**: For provider contracts
3. **Async/await**: For all async operations
4. **Error types**: Custom error classes for different failure modes

### Security Best Practices

1. **Never log API keys**: Redact in any debug output
2. **Validate responses**: Check LLM/TTS responses before processing
3. **CSP in Webview**: Prevent XSS in explanation panel
4. **Rate limiting awareness**: Handle 429 responses gracefully

## Open Questions Resolved

| Question | Resolution |
|----------|------------|
| How to play audio in VS Code? | node-speaker for extension-side playback |
| Cross-platform TTS? | say.js handles Windows/macOS/Linux |
| OpenRouter compatibility? | Uses OpenAI-compatible API, same SDK works |
| API key encryption? | VS Code SecretStorage API (built-in) |

## Dependencies Summary

| Package | Purpose | Version |
|---------|---------|---------|
| `openai` | OpenAI/OpenRouter API client | ^4.x |
| `@anthropic-ai/sdk` | Anthropic Claude client | ^0.x |
| `elevenlabs` | ElevenLabs TTS SDK | ^0.x |
| `say` | System TTS (cross-platform) | ^0.16.x |
| `speaker` | Audio playback in Node.js | ^0.5.x |
