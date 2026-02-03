import "dotenv/config";

import { generateText, type ModelMessage } from "ai";
import { openai } from "@ai-sdk/openai"; // Allow us to switch providers easily in the future

import { SYSTEM_PROMPT } from "./system/prompt";
import type { AgentCallbacks } from "../types";

const MODEL_NAME = "gpt-5-mini";

export const runAgent = async (
  useMessage: string,
  conversationHistory?: ModelMessage[],
  callback?: AgentCallbacks,
) => {
  const { text } = await generateText({
    model: openai(MODEL_NAME),
    prompt: useMessage,
    system: SYSTEM_PROMPT,
  });
  console.log(text);
};

runAgent("who won the nba finals in 2025");
