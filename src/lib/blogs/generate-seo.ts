import "server-only";
import OpenAI from "openai";

const clip = (value: unknown, max: number) => {
  const text = typeof value === "string" ? value.trim() : "";
  return text.length <= max ? text : text.slice(0, max).replace(/\s+\S*$/, "");
};

export async function generateSEO(title: string, text: string) {
  const fallback = {
    metaTitle: clip(title, 70),
    metaDescription: clip(text || title, 170),
    excerpt: clip(text || title, 300),
  };
  const apiKey = process.env.HIVE_API_KEY?.trim();
  if (!apiKey) return fallback;

  try {
    const hive = new OpenAI({ apiKey, baseURL: "https://api-cdn.thehive.ai/api/v3", timeout: 30_000 });
    const response = await hive.chat.completions.create({
      model: process.env.HIVE_MODEL || "deepseek-ai/deepseek-v4.1-flash-1017",
      temperature: 0.2,
      max_tokens: 3000,
      messages: [
        {
          role: "system",
          content:
            'You are an SEO editor. Return only JSON: {"metaTitle":"max 60 characters","metaDescription":"max 160 characters","excerpt":"1-2 sentences"}. Use English. Do not invent facts.',
        },
        { role: "user", content: `Title: ${title}\n\nArticle: ${text.slice(0, 8000)}` },
      ],
    });
    const raw = (response.choices[0]?.message.content ?? "").replace(/<think>[\s\S]*?<\/think>/g, "");
    const json = JSON.parse(raw.slice(raw.indexOf("{"), raw.lastIndexOf("}") + 1));

    return {
      metaTitle: clip(json.metaTitle, 70) || fallback.metaTitle,
      metaDescription: clip(json.metaDescription, 170) || fallback.metaDescription,
      excerpt: clip(json.excerpt, 300) || fallback.excerpt,
    };
  } catch (error) {
    console.error("SEO generation failed:", error);
    return fallback;
  }
}