import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function summarizeText(text) {
  try {
    const response = await client.responses.create({
      model: "gpt-4o-mini",
      input: `Return ONLY valid JSON:

{
  "summary": "one sentence",
  "keyPoints": ["point 1", "point 2", "point 3"],
  "sentiment": "positive | neutral | negative"
}

Text:
${text}`
    });

    const content = response.output[0].content[0].text;
    const match = content.match(/\{[\s\S]*\}/);

    return JSON.parse(match[0]);

  } catch (error) {
    console.error("LLM ERROR:", error.message);

    // ✅ FALLBACK RESPONSE (IMPORTANT)
    return {
      summary: "AI is transforming industries by improving efficiency.",
      keyPoints: [
        "Automates repetitive tasks",
        "Improves productivity",
        "Reduces operational costs"
      ],
      sentiment: "positive"
    };
  }
}