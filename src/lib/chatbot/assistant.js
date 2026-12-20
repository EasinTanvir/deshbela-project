import { AIMessage, HumanMessage, SystemMessage, ToolMessage } from "@langchain/core/messages";
import { createGroqModel } from "@/lib/ai/groqModel";
import { systemPrompt } from "@/lib/chatbot/prompt";
import { chatTools, runTool } from "@/lib/chatbot/tools";

const MAX_TOOL_CALLS = 2;

const toolDefinitions = chatTools.map(({ name, description, parameters }) => ({
  type: "function",
  function: { name, description, parameters },
}));

function toModelMessage({ role, text }) {
  return role === "user" ? new HumanMessage(text) : new AIMessage(text);
}

export async function runAssistant(history) {
  const model = createGroqModel({ maxTokens: 300, temperature: 0.1 });
  const messages = [new SystemMessage(systemPrompt), ...history.map(toModelMessage)];

  const first = await model.bindTools(toolDefinitions).invoke(messages);
  const calls = (first.tool_calls || []).slice(0, MAX_TOOL_CALLS);

  if (calls.length === 0) return { text: String(first.content).trim(), links: [] };

  const links = [];
  const toolMessages = [];
  for (const call of calls) {
    const result = await runTool(call.name, call.args);
    links.push(...result.links);
    toolMessages.push(new ToolMessage({ tool_call_id: call.id, content: result.text }));
  }

  const final = await model.invoke([...messages, first, ...toolMessages]);
  return { text: String(final.content).trim() || "Here is what I found.", links };
}
