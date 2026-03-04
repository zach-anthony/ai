---
'@ai-sdk/openai-compatible': patch
---

feat(openai-compatible): add support for max_completion_tokens parameter via config flag

Adds opt-in support for the `max_completion_tokens` parameter following OpenAI's 2024 deprecation of `max_tokens`. This change is controlled by a provider-level configuration flag to maintain backwards compatibility.

**Changes:**

- Added `useMaxCompletionTokens` config option to `OpenAICompatibleProviderSettings`
- When `useMaxCompletionTokens: true`, automatically maps `maxOutputTokens` to `max_completion_tokens` instead of `max_tokens`
- Allows explicit `maxCompletionTokens` in provider options to override the mapped value
- Default behavior unchanged: continues to use `max_tokens` for backwards compatibility

**Why a config flag?**
Unlike the main OpenAI package which can detect reasoning models, openai-compatible providers cannot automatically determine which models support the newer parameter. The config flag allows provider authors to opt-in based on their endpoint's capabilities.

**Usage:**

For provider authors creating an openai-compatible provider:

```typescript
import { createOpenAICompatible } from '@ai-sdk/openai-compatible';

// Provider that supports the new parameter
const myProvider = createOpenAICompatible({
  baseURL: 'https://api.example.com/v1',
  name: 'my-provider',
  apiKey: process.env.API_KEY,
  useMaxCompletionTokens: true, // Enable new parameter
});
```

For end users with explicit control:

```typescript
const result = await generateText({
  model: myProvider('model-name'),
  prompt: 'Your prompt',
  maxOutputTokens: 1000, // Automatically sent as max_completion_tokens
  providerOptions: {
    myProvider: {
      maxCompletionTokens: 500, // Optional: override the automatic mapping
    },
  },
});
```
