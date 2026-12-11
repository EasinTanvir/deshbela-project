import { ChatGroq } from "@langchain/groq";

export function createGroqModel({ maxTokens = 400, temperature = 0.2 } = {}) {
  return new ChatGroq({
    apiKey: process.env.GROQ_API_KEY,
    model: process.env.GROQ_MODEL || "openai/gpt-oss-20b",
    temperature,
    maxTokens,
    maxRetries: 1,
  });
}
