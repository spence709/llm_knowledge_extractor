import OpenAI from "openai";
import { extractKeywords } from "./utils.js";
import dotenv from "dotenv";
dotenv.config();

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function analyzeText(text) {
  const prompt = `
Summarize the text in 1-2 sentences. 
Extract JSON with:
{
  "summary": "...",
  "title": "string or null",
  "topics": ["3 key topics"],
  "sentiment": "positive|neutral|negative"
}
Text:
${text}
`;

  const response = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }],
    temperature: 0.3,
  });

  let parsed;
  try {
    parsed = JSON.parse(response.choices[0].message.content);
  } catch (e) {
    parsed = {
      summary: "Unable to parse",
      title: null,
      topics: [],
      sentiment: "neutral",
    };
  }

  return {
    ...parsed,
    keywords: extractKeywords(text),
  };
}
