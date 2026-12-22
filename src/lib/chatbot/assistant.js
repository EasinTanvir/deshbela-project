import { AIMessage, HumanMessage, SystemMessage, ToolMessage } from "@langchain/core/messages";
import { createGroqModel } from "@/lib/ai/groqModel";
import { systemPrompt } from "@/lib/chatbot/prompt";
import { chatTools } from "@/lib/chatbot/tools";

const publicSetup = { prompt: systemPrompt, tools: chatTools, maxToolCalls: 2, maxRounds: 1, maxTokens: 300 };

function toModelMessage({ role, text }) {
  return role === "user" ? new HumanMessage(text) : new AIMessage(text);
}

async function runCalls(calls, tools, links) {
  const results = [];
  for (const call of calls) {
    const tool = tools.find((item) => item.name === call.name);
    const result = tool ? await tool.run(call.args || {}) : { text: "I cannot do that.", links: [] };
    result.links.forEach((link) => {
      if (!links.some((item) => item.href === link.href)) links.push(link);
    });
    results.push(new ToolMessage({ tool_call_id: call.id, content: result.text }));
  }
  return results;
}

export async function runAssistant(history, setup = publicSetup) {
  const { prompt, tools, maxToolCalls, maxRounds, maxTokens } = setup;
  const model = createGroqModel({ maxTokens, temperature: 0.1 });
  const withTools = model.bindTools(
    tools.map(({ name, description, parameters }) => ({ type: "function", function: { name, description, parameters } })),
  );
  const messages = [new SystemMessage(prompt), ...history.map(toModelMessage)];
  const links = [];

  for (let round = 0; round < maxRounds; round += 1) {
    const reply = await withTools.invoke(messages);
    const calls = (reply.tool_calls || []).slice(0, maxToolCalls);
    if (calls.length === 0) return { text: String(reply.content).trim(), links };
    messages.push(reply, ...(await runCalls(calls, tools, links)));
  }

  const final = await model.invoke(messages);
  return { text: String(final.content).trim() || "Here is what I found.", links };
}
