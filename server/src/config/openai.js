import OpenAI from "openai";
import { loadEnv } from "./env.js";

const { OPENAI_API_KEY } = loadEnv();

export const openai = new OpenAI({
  apiKey: OPENAI_API_KEY,
});
