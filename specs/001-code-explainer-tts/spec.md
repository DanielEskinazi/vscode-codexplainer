# Feature Specification: Code Explainer with Text-to-Speech

**Feature Branch**: `001-code-explainer-tts`
**Created**: 2025-12-05
**Status**: Clarified
**Input**: User description: "A VS Code extension that allows users to select code and have an LLM explain it in a super helpful way. The extension includes TTS (Text-to-Speech) that reads the explanation aloud in English. There are two TTS options: a free tier using the system's default TTS (lower quality but free), and a paid premium tier that uses ElevenLabs API for high-quality, natural-sounding voices. The extension should have settings for API keys (LLM provider and ElevenLabs), voice selection, and TTS preference."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Get Code Explanation (Priority: P1)

As a developer, I want to select a piece of code in my editor and receive a clear, helpful explanation of what it does, so I can understand unfamiliar code quickly without leaving my development environment.

**Why this priority**: This is the core value proposition of the extension. Without code explanation, the TTS feature has nothing to read. This delivers immediate value to developers trying to understand codebases.

**Independent Test**: Can be fully tested by selecting any code snippet and triggering the explain command. Delivers value by showing a readable explanation in the editor.

**Acceptance Scenarios**:

1. **Given** I have code selected in the editor, **When** I trigger the "Explain Code" command, **Then** I see a helpful explanation of the selected code displayed in a dedicated side panel
2. **Given** I have no code selected, **When** I trigger the "Explain Code" command, **Then** I see a helpful message prompting me to select code first
3. **Given** I have code selected, **When** the explanation is being generated, **Then** I see a loading indicator so I know the system is working
4. **Given** the LLM service is unavailable, **When** I trigger the "Explain Code" command, **Then** I see a clear error message explaining the issue

---

### User Story 2 - Listen to Explanation with Free TTS (Priority: P2)

As a developer, I want to hear the code explanation read aloud using my system's default text-to-speech, so I can learn while multitasking or give my eyes a rest.

**Why this priority**: TTS is a key differentiator of this extension. The free tier ensures all users can access this feature without cost, supporting the freemium model.

**Independent Test**: Can be tested by generating an explanation and clicking a "Read Aloud" button. Delivers value by providing hands-free learning.

**Acceptance Scenarios**:

1. **Given** an explanation is displayed and TTS is set to "Free", **When** I trigger "Read Aloud", **Then** the system's default TTS reads the explanation in English
2. **Given** TTS is actively reading, **When** I trigger "Stop Reading", **Then** the TTS stops immediately
3. **Given** TTS is actively reading, **When** I trigger "Pause", **Then** the TTS pauses and can be resumed
4. **Given** no ElevenLabs API key is configured, **When** I try to use TTS, **Then** the system uses the free default TTS automatically

---

### User Story 3 - Listen with Premium ElevenLabs Voices (Priority: P3)

As a developer who values audio quality, I want to hear explanations read with natural-sounding ElevenLabs voices, so I have a more pleasant and professional listening experience.

**Why this priority**: Premium TTS is the monetization path. It builds on the free tier and provides upgrade incentive for users who want better quality.

**Independent Test**: Can be tested by configuring an ElevenLabs API key, selecting a voice, and playing an explanation. Delivers premium audio quality.

**Acceptance Scenarios**:

1. **Given** I have a valid ElevenLabs API key configured and TTS is set to "Premium", **When** I trigger "Read Aloud", **Then** the explanation is read using the selected ElevenLabs voice
2. **Given** I have an invalid ElevenLabs API key, **When** I trigger "Read Aloud" with Premium TTS, **Then** I see a clear error about the invalid key and am offered to fall back to free TTS
3. **Given** I have Premium TTS configured, **When** I open voice settings, **Then** I can see and select from available ElevenLabs voices
4. **Given** my ElevenLabs account has no remaining credits, **When** I trigger Premium TTS, **Then** I see a message about credits and am offered to use free TTS instead

---

### User Story 4 - Configure Extension Settings (Priority: P4)

As a developer, I want to configure my API keys and preferences in the extension settings, so I can personalize the experience and enable premium features.

**Why this priority**: Settings are necessary infrastructure but don't deliver direct user value. They enable other stories to function properly.

**Independent Test**: Can be tested by opening extension settings, entering values, and verifying they persist and take effect.

**Acceptance Scenarios**:

1. **Given** I open the extension settings, **When** I enter my LLM API key, **Then** the key is securely stored and used for subsequent explanations
2. **Given** I open the extension settings, **When** I enter my ElevenLabs API key, **Then** the key is securely stored and Premium TTS becomes available
3. **Given** I have both TTS options available, **When** I change my TTS preference, **Then** future "Read Aloud" actions use my selected option
4. **Given** I have Premium TTS enabled, **When** I select a different voice, **Then** future readings use the newly selected voice

---

### Edge Cases

- What happens when the selected code is extremely long (thousands of lines)?
  - The system enforces a user-configurable line limit (default: 500 lines)
  - If user sets limit above 500, a warning is shown about potential cost and performance impacts
  - Selections exceeding the configured limit are rejected with a clear message
- What happens when the user selects non-code text (comments only, or random text)?
  - The LLM should still attempt to explain the context or indicate it's not executable code
- What happens when the network connection is lost mid-explanation or mid-TTS?
  - The system should show an appropriate error and allow retry
- What happens when the user triggers a new explanation while TTS is still reading?
  - The current TTS should stop, and the new explanation flow should begin
- What happens when the system's default TTS is not available (headless server, etc.)?
  - The system should detect this and inform the user, suggesting Premium TTS if configured

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST allow users to select code in the editor and trigger an explanation command
- **FR-001a**: System MUST enforce a configurable maximum line limit for code selections (default: 500 lines)
- **FR-001b**: System MUST warn users in settings if they configure a limit above 500 lines (cost/performance warning)
- **FR-001c**: System MUST reject selections exceeding the configured limit with a clear message
- **FR-002**: System MUST send selected code to the configured LLM provider and display the explanation to the user
- **FR-002a**: System MUST support multiple LLM providers: OpenAI, Anthropic Claude, and OpenRouter
- **FR-002b**: System MUST allow users to select their preferred LLM provider in settings
- **FR-003**: System MUST provide visual feedback (loading indicator) while generating explanations
- **FR-003a**: System MUST display explanations in a dedicated side panel that persists until dismissed
- **FR-003b**: System MUST include TTS playback controls (Play, Pause, Stop) within the side panel
- **FR-004**: System MUST allow users to trigger text-to-speech playback of displayed explanations
- **FR-005**: System MUST support a "Free" TTS mode using the operating system's default text-to-speech engine
- **FR-006**: System MUST support a "Premium" TTS mode using ElevenLabs API when a valid API key is configured
- **FR-007**: System MUST allow users to stop TTS playback at any time
- **FR-008**: System MUST allow users to pause and resume TTS playback
- **FR-009**: System MUST securely store API keys (LLM provider and ElevenLabs)
- **FR-010**: System MUST allow users to select their preferred TTS mode (Free or Premium) in settings
- **FR-011**: System MUST allow users to select their preferred ElevenLabs voice when Premium TTS is enabled
- **FR-012**: System MUST gracefully fall back to Free TTS when Premium TTS fails (invalid key, no credits, service unavailable)
- **FR-013**: System MUST display clear, user-friendly error messages for all failure scenarios
- **FR-014**: System MUST provide explanations in English
- **FR-015**: System MUST work offline for Free TTS mode (assuming explanation is already generated)

### Key Entities

- **Code Selection**: The text selected by the user in the editor; includes the code content and language context
- **Explanation**: The LLM-generated description of the code; plain text formatted for readability and TTS consumption
- **TTS Configuration**: User preferences including mode (Free/Premium), selected voice, and API credentials
- **Voice**: An available TTS voice option; for Free mode, system voices; for Premium, ElevenLabs voice identifiers

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Users can obtain a code explanation within 10 seconds of triggering the command for typical code selections (under 100 lines)
- **SC-002**: 95% of explanation requests complete successfully when the LLM service is available
- **SC-003**: TTS playback begins within 2 seconds of user triggering "Read Aloud" for Free mode
- **SC-004**: TTS playback begins within 5 seconds of user triggering "Read Aloud" for Premium mode (accounting for API latency)
- **SC-005**: Users can configure all settings and API keys in under 3 minutes on first setup
- **SC-006**: Users report explanations as "helpful" or "very helpful" in at least 80% of cases (based on optional feedback)
- **SC-007**: Premium TTS audio quality is rated higher than Free TTS by users who try both
- **SC-008**: The extension handles errors gracefully with no crashes or unhandled exceptions in 99% of error scenarios

## Clarifications

### Session 2025-12-06

- Q: Which LLM provider(s) should the extension support? → A: Provider-agnostic architecture supporting OpenAI, Anthropic Claude, and OpenRouter (for access to multiple models via single API)
- Q: Where should explanations be displayed in VS Code? → A: Dedicated side panel (persistent visibility, accommodates TTS controls)
- Q: How should large code selections be handled? → A: User-configurable line limit in settings; warn user if configured limit exceeds 500 lines (due to cost/performance implications)

## Assumptions

- Users have an active internet connection for LLM explanation generation
- Users have access to at least one supported LLM provider (OpenAI, Anthropic, or OpenRouter)
- The operating system provides a default TTS engine that can be accessed programmatically
- ElevenLabs API maintains stable availability and pricing structure
- Users are comfortable entering API keys in extension settings (standard practice for developer tools)
- Explanations will be generated in English only for the initial release
