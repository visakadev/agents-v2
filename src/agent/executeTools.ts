import { tools } from "./tools/index.ts"; // we are using ES modules
export type ToolName = keyof typeof tools;
// All tools combined for the agent
export const executeTools = async (name: string, args: any) => {
  const tool = tools[name as ToolName];
  if (!tool) {
    return `Unknown Tool, ${name} not found, use something else.`; // hint to the LLM
  }
  const execute = tool.execute;
  if (!execute) {
    // this is not a registered tool
    return `Tool ${name} has no execute method.`;
  }
  const result = await execute(args, {
    toolCallId: "",
    messages: [], // we can pass the conversation history here if needed in the future
  });
  return String(result);
};
