import ai from "../config/gemini.js";
import { buildPrompt } from "../prompts/crm.prompt.js";

export const extractCRMData = async (records) => {
  const prompt = buildPrompt(records);

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
  });

  let text = response.text;

  // Remove markdown code fences if present
  text = text.replace(/```json/g, "").replace(/```/g, "").trim();

  return JSON.parse(text);
};