/**
 * Panel Message Contract
 *
 * Defines messages exchanged between the VS Code extension
 * and the Explanation Panel webview.
 */

import type { PlaybackState, Voice } from './tts-provider';

/**
 * Messages sent FROM extension TO webview
 */
export type ExtensionToWebviewMessage =
  | ShowExplanationMessage
  | ShowLoadingMessage
  | ShowErrorMessage
  | UpdatePlaybackStateMessage
  | UpdateVoicesMessage
  | UpdateSettingsMessage;

/**
 * Messages sent FROM webview TO extension
 */
export type WebviewToExtensionMessage =
  | PlayTTSMessage
  | PauseTTSMessage
  | ResumeTTSMessage
  | StopTTSMessage
  | ChangeVoiceMessage
  | CopyExplanationMessage
  | RegenerateMessage
  | OpenSettingsMessage
  | FeedbackMessage;

// ============================================
// Extension → Webview Messages
// ============================================

/**
 * Display a code explanation in the panel
 */
export interface ShowExplanationMessage {
  type: 'showExplanation';
  payload: {
    /** The explanation text (may contain markdown) */
    explanation: string;
    /** Original code snippet (truncated for display) */
    codeSnippet: string;
    /** Programming language */
    languageId: string;
    /** Which LLM generated this */
    provider: string;
    /** Specific model used */
    model: string;
    /** Generation timestamp */
    timestamp: string;
  };
}

/**
 * Show loading state while generating explanation
 */
export interface ShowLoadingMessage {
  type: 'showLoading';
  payload: {
    /** Progress message to display */
    message: string;
    /** Optional progress percentage (0-100) */
    progress?: number;
  };
}

/**
 * Show error state
 */
export interface ShowErrorMessage {
  type: 'showError';
  payload: {
    /** Error title */
    title: string;
    /** Error details */
    message: string;
    /** Whether retry is possible */
    canRetry: boolean;
    /** Suggested action */
    action?: {
      label: string;
      command: string;
    };
  };
}

/**
 * Update TTS playback state
 */
export interface UpdatePlaybackStateMessage {
  type: 'updatePlaybackState';
  payload: PlaybackState;
}

/**
 * Update available voices list
 */
export interface UpdateVoicesMessage {
  type: 'updateVoices';
  payload: {
    /** Available voices */
    voices: Voice[];
    /** Currently selected voice ID */
    selectedVoiceId: string | null;
    /** Current TTS mode */
    mode: 'free' | 'premium';
  };
}

/**
 * Update settings display in panel
 */
export interface UpdateSettingsMessage {
  type: 'updateSettings';
  payload: {
    /** Current TTS mode */
    ttsMode: 'free' | 'premium';
    /** Whether premium is available */
    premiumAvailable: boolean;
    /** Current playback speed */
    speed: number;
  };
}

// ============================================
// Webview → Extension Messages
// ============================================

/**
 * Request to start TTS playback
 */
export interface PlayTTSMessage {
  type: 'playTTS';
  payload?: {
    /** Optional voice override */
    voiceId?: string;
    /** Optional speed override */
    speed?: number;
  };
}

/**
 * Request to pause TTS playback
 */
export interface PauseTTSMessage {
  type: 'pauseTTS';
}

/**
 * Request to resume TTS playback
 */
export interface ResumeTTSMessage {
  type: 'resumeTTS';
}

/**
 * Request to stop TTS playback
 */
export interface StopTTSMessage {
  type: 'stopTTS';
}

/**
 * Change the selected voice
 */
export interface ChangeVoiceMessage {
  type: 'changeVoice';
  payload: {
    voiceId: string;
  };
}

/**
 * Copy explanation to clipboard
 */
export interface CopyExplanationMessage {
  type: 'copyExplanation';
}

/**
 * Request to regenerate explanation
 */
export interface RegenerateMessage {
  type: 'regenerate';
}

/**
 * Open extension settings
 */
export interface OpenSettingsMessage {
  type: 'openSettings';
  payload?: {
    /** Specific setting to focus */
    section?: string;
  };
}

/**
 * User feedback on explanation quality
 */
export interface FeedbackMessage {
  type: 'feedback';
  payload: {
    /** Feedback rating */
    rating: 'helpful' | 'not_helpful';
    /** Optional comment */
    comment?: string;
  };
}

// ============================================
// Type Guards
// ============================================

export function isExtensionMessage(
  msg: unknown
): msg is ExtensionToWebviewMessage {
  return (
    typeof msg === 'object' &&
    msg !== null &&
    'type' in msg &&
    typeof (msg as { type: unknown }).type === 'string'
  );
}

export function isWebviewMessage(
  msg: unknown
): msg is WebviewToExtensionMessage {
  return (
    typeof msg === 'object' &&
    msg !== null &&
    'type' in msg &&
    typeof (msg as { type: unknown }).type === 'string'
  );
}
