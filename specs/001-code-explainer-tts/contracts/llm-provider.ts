/**
 * LLM Provider Contract
 *
 * Defines the interface for LLM providers that generate code explanations.
 * All providers (OpenAI, Anthropic, OpenRouter) must implement this interface.
 */

/**
 * Supported LLM provider types
 */
export type LLMProviderType = 'openai' | 'anthropic' | 'openrouter';

/**
 * Request to generate a code explanation
 */
export interface ExplainCodeRequest {
  /** The code to explain */
  code: string;

  /** Programming language identifier (e.g., "typescript", "python") */
  languageId: string;

  /** Optional file name for additional context */
  fileName?: string;

  /** Maximum tokens for the response (provider-specific handling) */
  maxTokens?: number;
}

/**
 * Response from code explanation
 */
export interface ExplainCodeResponse {
  /** The generated explanation text */
  explanation: string;

  /** Model used for generation */
  model: string;

  /** Tokens used in the request (if available) */
  promptTokens?: number;

  /** Tokens used in the response (if available) */
  completionTokens?: number;

  /** Total cost in USD (if calculable) */
  estimatedCost?: number;
}

/**
 * Result of API key validation
 */
export interface ValidateKeyResult {
  /** Whether the key is valid */
  valid: boolean;

  /** Error message if invalid */
  error?: string;

  /** Available models for this key (if valid) */
  availableModels?: string[];
}

/**
 * LLM Provider configuration
 */
export interface LLMProviderConfig {
  /** Provider type */
  type: LLMProviderType;

  /** API key for authentication */
  apiKey: string;

  /** Model to use (provider-specific default if not set) */
  model?: string;

  /** Custom base URL (for OpenRouter or proxies) */
  baseUrl?: string;
}

/**
 * LLM Provider interface
 *
 * All LLM providers must implement this interface.
 */
export interface LLMProvider {
  /** Provider identifier */
  readonly name: LLMProviderType;

  /** Human-readable display name */
  readonly displayName: string;

  /** Default model for this provider */
  readonly defaultModel: string;

  /**
   * Generate a code explanation
   *
   * @param request - The code to explain and context
   * @returns The explanation response
   * @throws LLMProviderError on failure
   */
  explain(request: ExplainCodeRequest): Promise<ExplainCodeResponse>;

  /**
   * Validate the configured API key
   *
   * @returns Validation result with available models if valid
   */
  validateApiKey(): Promise<ValidateKeyResult>;

  /**
   * Get available models for this provider
   *
   * @returns List of model identifiers
   */
  getAvailableModels(): Promise<string[]>;

  /**
   * Check if the provider is properly configured
   *
   * @returns true if ready to use
   */
  isConfigured(): boolean;
}

/**
 * LLM Provider error types
 */
export type LLMErrorType =
  | 'auth_error'      // Invalid or missing API key
  | 'rate_limit'      // Rate limit exceeded
  | 'quota_exceeded'  // Usage quota exceeded
  | 'model_error'     // Invalid model or model unavailable
  | 'network_error'   // Network connectivity issue
  | 'timeout'         // Request timed out
  | 'invalid_request' // Malformed request
  | 'server_error'    // Provider server error
  | 'unknown';        // Unknown error

/**
 * Custom error for LLM provider failures
 */
export class LLMProviderError extends Error {
  constructor(
    public readonly type: LLMErrorType,
    message: string,
    public readonly provider: LLMProviderType,
    public readonly retryable: boolean = false,
    public readonly cause?: Error
  ) {
    super(message);
    this.name = 'LLMProviderError';
  }
}

/**
 * Factory function type for creating LLM providers
 */
export type LLMProviderFactory = (config: LLMProviderConfig) => LLMProvider;
