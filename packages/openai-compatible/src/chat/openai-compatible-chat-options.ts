import { z } from 'zod/v4';

export type OpenAICompatibleChatModelId = string;

export const openaiCompatibleLanguageModelChatOptions = z.object({
  /**
   * A unique identifier representing your end-user, which can help the provider to
   * monitor and detect abuse.
   */
  user: z.string().optional(),

  /**
   * Reasoning effort for reasoning models. Defaults to `medium`.
   */
  reasoningEffort: z.string().optional(),

  /**
   * Controls the verbosity of the generated text. Defaults to `medium`.
   */
  textVerbosity: z.string().optional(),

  /**
   * Whether to use strict JSON schema validation.
   * When true, the model uses constrained decoding to guarantee schema compliance.
   * Only used when the provider supports structured outputs and a schema is provided.
   *
   * @default true
   */
  strictJsonSchema: z.boolean().optional(),

  /**
   * Maximum number of completion tokens to generate.
   * When set, this will use the max_completion_tokens parameter instead of max_tokens.
   * This is useful for OpenAI-compatible endpoints that have adopted the newer parameter name.
   *
   * Note: Not all OpenAI-compatible endpoints support this parameter, especially
   * for models released before OpenAI's deprecation of max_tokens in 2024.
   * If unsupported, the endpoint may reject the request.
   */
  maxCompletionTokens: z.number().optional(),
});

export type OpenAICompatibleLanguageModelChatOptions = z.infer<
  typeof openaiCompatibleLanguageModelChatOptions
>;
