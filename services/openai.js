import { OpenRouter } from "@openrouter/sdk";

export async function askOpenai(messages, subject, level) {
  const openRouter = new OpenRouter({
    apiKey: process.env.EXPO_PUBLIC_OPENROUTER_API_KEY,
  });

  const systemPrompt = `Tu es un professeur pédagogique.
  Sujet: ${subject}
  Niveau: ${level}
  Explique simplement.
  Pose parfois des questions.`;

  const chatMessages = [{ role: "system", content: systemPrompt }, ...messages];

  const res = await openRouter.chat.send({
    model: "openai/gpt-4o-mini", // Using a more affordable model
    messages: chatMessages,
    max_tokens: 2000, // Limit tokens to stay within budget
    stream: false,
  });

  const content = res.choices[0].message.content;

  // Handle different content types from OpenRouter
  if (typeof content === "string") {
    return content;
  } else if (Array.isArray(content)) {
    // Extract text from content items
    return content
      .map((item) => {
        if (typeof item === "object" && item.type === "text") {
          return item.text;
        }
        return "";
      })
      .join("");
  }

  return "Désolé, je n'ai pas pu générer une réponse.";
}
