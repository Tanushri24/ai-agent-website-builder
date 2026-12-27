import OpenAI from "openai";

const instructions = `You build websites. Return only one complete HTML document, with no markdown.
Put all CSS in a <style> tag and any JavaScript in a <script> tag.
Make it responsive and accessible. Do not use external images or libraries.`;

const ask = async (content) => {
  const client = new OpenAI({
    apiKey: process.env.GEMINI_API_KEY,
    baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/",
  });

  const response = await client.chat.completions.create({
    model: process.env.GEMINI_MODEL || "gemini-3.8-flash",
    messages: [
      { role: "system", content: instructions },
      { role: "user", content },
    ],
  });

  const choice = response.choices[0];
  if (choice?.finish_reason !== "stop" || !choice.message.content) {
    throw new Error("The AI did not finish the website");
  }
  return choice.message.content.trim().replace(/^```(?:html)?\s*|\s*```$/g, "");
};

export const generateWebsite = (prompt) => ask(prompt);

export const editWebsite = (html, instruction) =>
  ask(`Change this website as requested. Keep everything else the same.
Request: ${instruction}

Current website:
${html}`);