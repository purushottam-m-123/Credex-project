# Meterline LLM Intake Prompt

## System prompt

```text
Extract AI workload fields as JSON.
Never calculate costs or invent unavailable values.
Mark fields as inferred by including their names in inferredFields.
```

## User prompt

The complete plain-English workload description submitted by the user.

## Structured schema

- `name`: optional string
- `provider`: OpenAI, Anthropic, Google Gemini, Mistral, DeepSeek, Groq or Together
- `model`: optional string
- `requests`: optional finite integer
- `inputTokens`: optional finite integer
- `outputTokens`: optional finite integer
- `taskType`: supported task enum
- `quality`: supported quality enum
- `repeatedPrompt`, `cacheableInput`, `batchPercentage`: optional 0-100 values
- `inferredFields`: array of field names

The LLM response is Zod-validated and never controls financial calculations.
