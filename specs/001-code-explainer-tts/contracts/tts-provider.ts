/**
 * TTS Provider Contract
 *
 * Defines the interface for Text-to-Speech providers.
 * Supports both free (system TTS) and premium (ElevenLabs) tiers.
 */

/**
 * Supported TTS provider modes
 */
export type TTSMode = 'free' | 'premium';

/**
 * Playback status states
 */
export type PlaybackStatus = 'idle' | 'playing' | 'paused' | 'error';

/**
 * Voice information
 */
export interface Voice {
  /** Unique voice identifier */
  id: string;

  /** Human-readable name */
  name: string;

  /** Provider source */
  provider: 'system' | 'elevenlabs';

  /** Optional preview audio URL */
  previewUrl?: string;

  /** Voice characteristics/labels */
  labels?: string[];

  /** Language code (e.g., "en-US") */
  language?: string;

  /** Gender if known */
  gender?: 'male' | 'female' | 'neutral';
}

/**
 * TTS playback request
 */
export interface SpeakRequest {
  /** Text to speak */
  text: string;

  /** Voice to use (optional, uses default if not specified) */
  voiceId?: string;

  /** Playback speed multiplier (0.5 - 2.0) */
  speed?: number;
}

/**
 * Current playback state
 */
export interface PlaybackState {
  /** Current status */
  status: PlaybackStatus;

  /** Mode being used */
  mode: TTSMode;

  /** Progress percentage (0-100), if trackable */
  progress?: number;

  /** Error message if status is 'error' */
  error?: string;
}

/**
 * TTS playback event types
 */
export type TTSEventType =
  | 'start'     // Playback started
  | 'progress'  // Progress update
  | 'pause'     // Playback paused
  | 'resume'    // Playback resumed
  | 'stop'      // Playback stopped
  | 'complete'  // Playback finished naturally
  | 'error';    // Error occurred

/**
 * TTS event payload
 */
export interface TTSEvent {
  type: TTSEventType;
  state: PlaybackState;
  timestamp: Date;
}

/**
 * Event listener callback
 */
export type TTSEventListener = (event: TTSEvent) => void;

/**
 * TTS Provider configuration
 */
export interface TTSProviderConfig {
  /** Provider mode */
  mode: TTSMode;

  /** ElevenLabs API key (required for premium) */
  elevenLabsApiKey?: string;

  /** Default voice ID */
  defaultVoiceId?: string;

  /** Default playback speed */
  defaultSpeed?: number;
}

/**
 * TTS Provider interface
 *
 * All TTS providers must implement this interface.
 */
export interface TTSProvider {
  /** Provider mode */
  readonly mode: TTSMode;

  /** Human-readable display name */
  readonly displayName: string;

  /**
   * Start speaking the provided text
   *
   * @param request - Text and voice settings
   * @throws TTSProviderError on failure
   */
  speak(request: SpeakRequest): Promise<void>;

  /**
   * Pause current playback
   */
  pause(): void;

  /**
   * Resume paused playback
   */
  resume(): void;

  /**
   * Stop playback completely
   */
  stop(): void;

  /**
   * Get current playback state
   */
  getState(): PlaybackState;

  /**
   * Get available voices
   *
   * @returns List of available voices
   */
  getVoices(): Promise<Voice[]>;

  /**
   * Check if the provider is available and configured
   *
   * For free mode: checks if system TTS is available
   * For premium: checks if API key is valid
   */
  isAvailable(): Promise<boolean>;

  /**
   * Subscribe to playback events
   *
   * @param listener - Callback for events
   * @returns Unsubscribe function
   */
  onEvent(listener: TTSEventListener): () => void;
}

/**
 * TTS error types
 */
export type TTSErrorType =
  | 'not_available'   // TTS not available on system
  | 'auth_error'      // Invalid ElevenLabs API key
  | 'quota_exceeded'  // ElevenLabs quota/credits exhausted
  | 'voice_not_found' // Requested voice doesn't exist
  | 'network_error'   // Network connectivity issue
  | 'audio_error'     // Audio playback failed
  | 'unknown';        // Unknown error

/**
 * Custom error for TTS provider failures
 */
export class TTSProviderError extends Error {
  constructor(
    public readonly type: TTSErrorType,
    message: string,
    public readonly mode: TTSMode,
    public readonly fallbackAvailable: boolean = false,
    public readonly cause?: Error
  ) {
    super(message);
    this.name = 'TTSProviderError';
  }
}

/**
 * Factory function type for creating TTS providers
 */
export type TTSProviderFactory = (config: TTSProviderConfig) => TTSProvider;
