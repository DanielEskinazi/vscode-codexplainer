/**
 * Code Explainer Extension Contracts
 *
 * This module exports all contract interfaces and types
 * used throughout the extension.
 */

// LLM Provider contracts
export type {
  LLMProviderType,
  ExplainCodeRequest,
  ExplainCodeResponse,
  ValidateKeyResult,
  LLMProviderConfig,
  LLMProvider,
  LLMErrorType,
  LLMProviderFactory,
} from './llm-provider';

export { LLMProviderError } from './llm-provider';

// TTS Provider contracts
export type {
  TTSMode,
  PlaybackStatus,
  Voice,
  SpeakRequest,
  PlaybackState,
  TTSEventType,
  TTSEvent,
  TTSEventListener,
  TTSProviderConfig,
  TTSProvider,
  TTSErrorType,
  TTSProviderFactory,
} from './tts-provider';

export { TTSProviderError } from './tts-provider';

// Panel message contracts
export type {
  ExtensionToWebviewMessage,
  WebviewToExtensionMessage,
  ShowExplanationMessage,
  ShowLoadingMessage,
  ShowErrorMessage,
  UpdatePlaybackStateMessage,
  UpdateVoicesMessage,
  UpdateSettingsMessage,
  PlayTTSMessage,
  PauseTTSMessage,
  ResumeTTSMessage,
  StopTTSMessage,
  ChangeVoiceMessage,
  CopyExplanationMessage,
  RegenerateMessage,
  OpenSettingsMessage,
  FeedbackMessage,
} from './panel-messages';

export {
  isExtensionMessage,
  isWebviewMessage,
} from './panel-messages';
