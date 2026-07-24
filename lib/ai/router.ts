/**
 * KidMind AI — Intelligent AI Model Router
 * Inspects queries and conditions to route them to the most suitable model.
 */

import { callClaude, AIMessage } from "./claude";
import { callOpenAI } from "./openai";
import { callGemini } from "./gemini";
import { childSafetySanitize } from "./safetyFilter";

/**
 * Executes a simulated or real Groq Llama 3 API call.
 */
async function callGroq(
  systemPrompt: string,
  messages: AIMessage[]
): Promise<string> {
  const apiKey = process.env.GROQ_API_KEY;
  const userQuery = messages[messages.length - 1]?.content || "";

  if (!apiKey) {
    return childSafetySanitize(getMockGroqResponse(userQuery, systemPrompt));
  }

  try {
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "llama3-8b-8192",
        max_tokens: 300, // Small tokens for fast response mode!
        temperature: 0.5,
        messages: [
          { role: "system", content: systemPrompt },
          ...messages.map(m => ({ role: m.role, content: m.content }))
        ]
      })
    });

    if (!response.ok) {
      throw new Error("Groq API request failed");
    }

    const data = await response.json();
    return childSafetySanitize(data.choices?.[0]?.message?.content || "");
  } catch (error) {
    console.error("Groq call failed, falling back to mock:", error);
    return childSafetySanitize(getMockGroqResponse(userQuery, systemPrompt));
  }
}

/**
 * Intelligent Local Mock for Groq Llama 3 (Fast definitions, GK, and quiz hints)
 */
function getMockGroqResponse(query: string, systemPrompt: string): string {
  const lowerQuery = query.toLowerCase();
  
  // Extract student details
  const studentMatch = systemPrompt.match(/Current student: ([^,]+)/);
  const studentName = studentMatch ? studentMatch[1] : "Explorer";

  // Fast Hints
  if (lowerQuery.includes("hint") || lowerQuery.includes("clue")) {
    return `⚡ **KidMind Fast Hint**: You're doing great, ${studentName}! 🌟 Try dividing by the smallest prime number (which is 2!) or checking if the first letter of the word needs to be capitalized! You've got this! 🧠✨`;
  }

  // General GK facts
  if (lowerQuery.includes("capital") || lowerQuery.includes("india") || lowerQuery.includes("president") || lowerQuery.includes("prime minister")) {
    return `⚡ **KidMind Fast Fact**: Hey ${studentName}! 🇮🇳 The capital of India is **New Delhi**! 🏛️ It became the capital in 1911. Did you know New Delhi is famous for historical monuments like the India Gate and Qutub Minar? Super cool! 🌟`;
  }

  // Default Quick Definition
  return `⚡ **KidMind Quick Mode**: Hey ${studentName}! That's a super question! 🌟 A quick definition: **A molecule is the smallest unit of a substance that still behaves like that substance!** It is made of two or more atoms bonded together. 🧪✨`;
}

export interface RouteResult {
  modelName: "Claude 3.5 Sonnet" | "GPT-4o" | "Gemini 1.5 Flash" | "Groq (Llama 3)";
  response: string;
}

/**
 * Core Router Logic
 * Routes inputs based on task nature, content, and file attachments.
 */
export async function routeAndExecuteAI(
  systemPrompt: string,
  messages: AIMessage[],
  subject: string,
  base64Image?: string
): Promise<RouteResult> {
  const lastMessage = messages[messages.length - 1]?.content || "";
  const query = lastMessage.toLowerCase();

  // Rule 1: Multimodal Inputs -> Always Route to Gemini
  if (base64Image || query.includes("image") || query.includes("picture") || query.includes("photo") || query.includes("diagram")) {
    const response = await callGemini(systemPrompt, lastMessage, base64Image);
    return { modelName: "Gemini 1.5 Flash", response };
  }

  // Rule 2: Fast responses / Quiz Hints / GK Questions -> Route to Groq (Llama 3)
  if (
    query.includes("hint") ||
    query.includes("quick definition") ||
    query.includes("fast fact") ||
    query.includes("capital of") ||
    query.includes("who is") ||
    subject === "General Knowledge"
  ) {
    const response = await callGroq(systemPrompt, messages);
    return { modelName: "Groq (Llama 3)", response };
  }

  // Rule 3: Coding and complex logic / Riddles -> Route to GPT-4o
  if (
    query.includes("code") ||
    query.includes("debug") ||
    query.includes("python") ||
    query.includes("javascript") ||
    query.includes("loop") ||
    query.includes("riddle") ||
    query.includes("logic") ||
    subject === "Coding"
  ) {
    const response = await callOpenAI(systemPrompt, messages);
    return { modelName: "GPT-4o", response };
  }

  // Rule 4: Default / Complex Math / Essay explanations -> Route to Claude (Primary)
  const response = await callClaude(systemPrompt, messages);
  return { modelName: "Claude 3.5 Sonnet", response };
}
