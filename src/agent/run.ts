import "dotenv/config";

import { generateText, type ModelMessage } from "ai";
import { openai } from "@ai-sdk/openai"; // Allow us to switch providers easily in the future
import { getTracer, Laminar } from "@lmnr-ai/lmnr";
import { tools } from "./tools/index.ts";
import { executeTools } from "./executeTools.ts";

import { SYSTEM_PROMPT } from "./system/prompt";
import type { AgentCallbacks } from "../types";

const MODEL_NAME = "gpt-5-mini";
Laminar.initialize({
  projectApiKey: process.env.LMNR_PROJECT_API_KEY || "",
});

export const runAgent = async (
  useMessage: string,
  conversationHistory?: ModelMessage[],
  callback?: AgentCallbacks,
) => {
  const { text, toolCalls } = await generateText({
    model: openai(MODEL_NAME),
    prompt: useMessage,
    system: SYSTEM_PROMPT,
    tools,
    experimental_telemetry: {
      isEnabled: true,
      tracer: getTracer(),
    },
  });

  // toolChoice: "auto", // required |
  // activeTools: Object.keys(tools),
  //   console.log(text, toolCalls);
  console.log("Agent Response:", text);
  //   {
  //     type: 'tool-call',
  //     toolCallId: 'call_pdzl11ZBmQt2knO7JEJLIUIr',
  //     toolName: 'dateTime',
  //     input: {},
  //     providerExecuted: undefined,

  toolCalls.forEach(async (toolCall) => {
    const result = await executeTools(toolCall.toolName, toolCall.input);
    console.log(`Tool: ${toolCall.toolName} Result: ${result}`);
  });
};
await Laminar.flush(); // ensure all telemetry is sent before exiting

runAgent("What is the current date and time?");
