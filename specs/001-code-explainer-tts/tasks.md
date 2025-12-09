# Tasks: Code Explainer with Text-to-Speech

**Input**: Design documents from `/specs/001-code-explainer-tts/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/

**Tests**: No explicit test requirement in spec. Tests are optional - add later if needed.

**Organization**: Tasks grouped by user story to enable independent implementation and testing.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3, US4)
- Include exact file paths in descriptions

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: VS Code extension project initialization

- [ ] T001 Initialize VS Code extension project with `yo code` generator
- [ ] T002 Configure package.json with extension metadata, activation events, and contribution points
- [ ] T003 [P] Setup TypeScript configuration in tsconfig.json
- [ ] T004 [P] Configure webpack bundling in webpack.config.js
- [ ] T005 [P] Setup ESLint and Prettier configuration
- [ ] T006 [P] Create .vscode/launch.json for extension debugging
- [ ] T007 [P] Create .vscode/tasks.json for build automation
- [ ] T008 Install dependencies: openai, @anthropic-ai/sdk, elevenlabs, say, speaker

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure required by ALL user stories

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [ ] T009 Create extension entry point in src/extension.ts with activation/deactivation
- [ ] T010 [P] Create error utilities in src/utils/errors.ts (LLMProviderError, TTSProviderError)
- [ ] T011 [P] Create code selection utilities in src/utils/codeSelection.ts (validation, line counting)
- [ ] T012 Implement SecretService in src/services/secretService.ts using VS Code SecretStorage API
- [ ] T013 Implement ConfigService in src/services/configService.ts for extension settings
- [ ] T014 Define contribution points in package.json for settings schema (llmProvider, ttsMode, maxLineLimit, etc.)
- [ ] T015 Create LLM provider interface and factory in src/providers/llm/index.ts
- [ ] T016 Create TTS provider interface and factory in src/providers/tts/index.ts

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 - Get Code Explanation (Priority: P1) 🎯 MVP

**Goal**: Select code and receive LLM-powered explanation displayed in side panel

**Independent Test**: Select any code snippet, trigger "Explain Code" command, see explanation in side panel

### Implementation for User Story 1

- [ ] T017 [P] [US1] Implement OpenAI provider in src/providers/llm/openai.ts
- [ ] T018 [P] [US1] Implement Anthropic provider in src/providers/llm/anthropic.ts
- [ ] T019 [P] [US1] Implement OpenRouter provider in src/providers/llm/openrouter.ts
- [ ] T020 [US1] Create ExplanationPanel webview in src/panels/ExplanationPanel.ts
- [ ] T021 [US1] Create panel HTML/CSS template with explanation display area in src/panels/ExplanationPanel.ts
- [ ] T022 [US1] Implement explainCode command handler in src/commands/explainCode.ts
- [ ] T023 [US1] Add code selection validation (empty check, line limit) in explainCode command
- [ ] T024 [US1] Integrate LLM provider factory with explainCode command
- [ ] T025 [US1] Add loading indicator to ExplanationPanel during LLM generation
- [ ] T026 [US1] Add error display in ExplanationPanel for LLM failures
- [ ] T027 [US1] Register "codeExplainer.explainCode" command in src/extension.ts
- [ ] T028 [US1] Add command palette entry and keyboard shortcut in package.json

**Checkpoint**: User Story 1 complete - can select code and see explanations

---

## Phase 4: User Story 2 - Free TTS Playback (Priority: P2)

**Goal**: Listen to explanations using system default TTS with play/pause/stop controls

**Independent Test**: After explanation displays, click Play to hear system TTS read it aloud

**Dependencies**: Requires US1 (explanation must exist to read)

### Implementation for User Story 2

- [ ] T029 [US2] Implement SystemTTS provider in src/providers/tts/systemTts.ts using say.js
- [ ] T030 [US2] Add play/pause/stop methods to SystemTTS provider
- [ ] T031 [US2] Add TTS playback state management to TTS provider factory
- [ ] T032 [US2] Add TTS control buttons (Play, Pause, Stop) to ExplanationPanel HTML
- [ ] T033 [US2] Implement panel-to-extension messaging for TTS commands in src/panels/ExplanationPanel.ts
- [ ] T034 [US2] Implement TTS control command handlers in src/commands/ttsControls.ts
- [ ] T035 [US2] Update ExplanationPanel to show playback state (playing, paused, idle)
- [ ] T036 [US2] Register TTS commands in src/extension.ts (play, pause, resume, stop)
- [ ] T037 [US2] Handle TTS availability check (detect if system TTS works)

**Checkpoint**: User Story 2 complete - can listen to explanations with free TTS

---

## Phase 5: User Story 3 - Premium ElevenLabs TTS (Priority: P3)

**Goal**: Listen to explanations using high-quality ElevenLabs voices

**Independent Test**: Configure ElevenLabs API key, select voice, hear premium quality TTS

**Dependencies**: Requires US2 (TTS infrastructure), extends TTS capability

### Implementation for User Story 3

- [ ] T038 [US3] Implement ElevenLabs provider in src/providers/tts/elevenlabs.ts
- [ ] T039 [US3] Add streaming audio support for faster playback start in ElevenLabs provider
- [ ] T040 [US3] Implement voice listing API call in ElevenLabs provider
- [ ] T041 [US3] Add audio playback using node-speaker in ElevenLabs provider
- [ ] T042 [US3] Add voice selector dropdown to ExplanationPanel
- [ ] T043 [US3] Implement voice selection persistence via ConfigService
- [ ] T044 [US3] Add fallback logic to Free TTS when Premium fails (invalid key, no credits)
- [ ] T045 [US3] Display ElevenLabs-specific errors (quota exceeded, auth error) in panel
- [ ] T046 [US3] Update TTS provider factory to switch between free/premium based on config

**Checkpoint**: User Story 3 complete - premium TTS available for users with ElevenLabs keys

---

## Phase 6: User Story 4 - Extension Settings (Priority: P4)

**Goal**: Configure API keys and preferences through VS Code settings

**Independent Test**: Open settings, enter API keys, verify they persist and take effect

**Dependencies**: Settings support all other stories but can be refined last

### Implementation for User Story 4

- [ ] T047 [US4] Add LLM API key input commands (store via SecretService)
- [ ] T048 [US4] Add ElevenLabs API key input command
- [ ] T049 [US4] Implement API key validation on save (test API call)
- [ ] T050 [US4] Add line limit warning in settings (when > 500)
- [ ] T051 [US4] Add LLM provider selection dropdown in settings
- [ ] T052 [US4] Add TTS mode selection (free/premium) in settings
- [ ] T053 [US4] Add model selection for each LLM provider in settings
- [ ] T054 [US4] Create "Configure Code Explainer" welcome walkthrough
- [ ] T055 [US4] Register settings commands in src/extension.ts

**Checkpoint**: User Story 4 complete - full settings management available

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Improvements affecting multiple user stories

- [ ] T056 [P] Add extension icon and marketplace assets
- [ ] T057 [P] Write README.md with installation and usage instructions
- [ ] T058 [P] Add CHANGELOG.md for version tracking
- [ ] T059 Implement graceful degradation when no API keys configured
- [ ] T060 Add telemetry opt-in for usage analytics (if desired)
- [ ] T061 Performance optimization: cache LLM responses for identical selections
- [ ] T062 Run quickstart.md validation - verify all documented features work
- [ ] T063 Package extension as .vsix for distribution

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup - BLOCKS all user stories
- **US1 (Phase 3)**: Depends on Foundational - Core MVP
- **US2 (Phase 4)**: Depends on Foundational + US1 ExplanationPanel
- **US3 (Phase 5)**: Depends on Foundational + US2 TTS infrastructure
- **US4 (Phase 6)**: Depends on Foundational - Can run in parallel with US1-3
- **Polish (Phase 7)**: Depends on all user stories complete

### User Story Dependencies

```
Foundational (Phase 2)
         │
         ├──────────────────────────┐
         ▼                          ▼
    US1 (Code Explain)         US4 (Settings)
         │                          │
         ▼                          │
    US2 (Free TTS)                  │
         │                          │
         ▼                          │
    US3 (Premium TTS)               │
         │                          │
         └──────────┬───────────────┘
                    ▼
              Polish (Phase 7)
```

### Parallel Opportunities

**Within Setup (Phase 1)**:
- T003, T004, T005, T006, T007 can all run in parallel

**Within Foundational (Phase 2)**:
- T010, T011 can run in parallel (utilities)

**Within US1 (Phase 3)**:
- T017, T018, T019 can all run in parallel (LLM providers)

**Across User Stories**:
- US4 (Settings) can be developed in parallel with US1, US2, US3

---

## Parallel Example: LLM Providers (US1)

```bash
# Launch all LLM provider implementations together:
Task: "Implement OpenAI provider in src/providers/llm/openai.ts"
Task: "Implement Anthropic provider in src/providers/llm/anthropic.ts"
Task: "Implement OpenRouter provider in src/providers/llm/openrouter.ts"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup (8 tasks)
2. Complete Phase 2: Foundational (8 tasks)
3. Complete Phase 3: User Story 1 (12 tasks)
4. **STOP and VALIDATE**: Test code explanation works end-to-end
5. Deploy/demo if ready - core value delivered!

### Incremental Delivery

1. Setup + Foundational → Foundation ready
2. Add US1 → Test → Deploy (MVP: Code explanation works!)
3. Add US2 → Test → Deploy (Free TTS added!)
4. Add US3 → Test → Deploy (Premium TTS added!)
5. Add US4 → Test → Deploy (Full settings!)
6. Polish → Final release

### Recommended Order (Single Developer)

1. Phase 1: Setup (T001-T008)
2. Phase 2: Foundational (T009-T016)
3. Phase 3: US1 - Code Explanation (T017-T028) ← **MVP milestone**
4. Phase 4: US2 - Free TTS (T029-T037)
5. Phase 5: US3 - Premium TTS (T038-T046)
6. Phase 6: US4 - Settings (T047-T055)
7. Phase 7: Polish (T056-T063)

---

## Summary

| Phase | User Story | Task Count | Parallel Tasks |
|-------|------------|------------|----------------|
| 1 | Setup | 8 | 5 |
| 2 | Foundational | 8 | 2 |
| 3 | US1 - Code Explanation | 12 | 3 |
| 4 | US2 - Free TTS | 9 | 0 |
| 5 | US3 - Premium TTS | 9 | 0 |
| 6 | US4 - Settings | 9 | 0 |
| 7 | Polish | 8 | 3 |
| **Total** | | **63** | **13** |

**MVP Scope**: Phases 1-3 (28 tasks) delivers working code explanation feature
