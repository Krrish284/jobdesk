'use strict';
/* One entry per provider. kind = request format for normal replies. search = how web search is done (absent = none). */
const PROVIDERS = {
  anthropic:  { name: 'Anthropic (Claude)', kind: 'anthropic', base: 'https://api.anthropic.com/v1', search: 'anthropic', model: 'claude-sonnet-5-5' },
  openai:     { name: 'OpenAI', kind: 'chat', base: 'https://api.openai.com/v1', search: 'responses', tool: 'web_search' },
  gemini:     { name: 'Google Gemini', kind: 'chat', base: 'https://generativelanguage.googleapis.com/v1beta/openai', search: 'gemini' },
  openrouter: { name: 'OpenRouter (many models, one key)', kind: 'chat', base: 'https://openrouter.ai/api/v1', search: 'responses', tool: 'openrouter:web_search' },
  xai:        { name: 'xAI (Grok)', kind: 'chat', base: 'https://api.x.ai/v1', search: 'responses', tool: 'web_search', relay: true },
  groq:       { name: 'Groq', kind: 'chat', base: 'https://api.groq.com/openai/v1', search: 'groq', relay: true },
  mistral:    { name: 'Mistral', kind: 'chat', base: 'https://api.mistral.ai/v1', relay: true },
  deepseek:   { name: 'DeepSeek', kind: 'chat', base: 'https://api.deepseek.com/v1', relay: true },
  together:   { name: 'Together AI', kind: 'chat', base: 'https://api.together.xyz/v1', relay: true },
  custom:     { name: 'Custom or local (OpenAI-compatible)', kind: 'chat', base: '', keyOptional: true },
};
