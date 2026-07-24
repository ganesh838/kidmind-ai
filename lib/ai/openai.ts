/**
 * KidMind AI — OpenAI GPT-4o Wrapper
 * Used for reasoning-heavy, logical, coding, and debugging tasks.
 * Falls back to an intelligent mock coding assistant if OPENAI_API_KEY is missing.
 */

import { childSafetySanitize } from "./safetyFilter";
import { AIMessage } from "./claude";

/**
 * Calls OpenAI GPT-4o API or triggers the local simulation fallback.
 * @param systemPrompt Instructions defining KidMind persona, grade context, and mode.
 * @param messages Historical conversation array.
 */
export async function callOpenAI(
  systemPrompt: string,
  messages: AIMessage[]
): Promise<string> {
  const apiKey = process.env.OPENAI_API_KEY;
  const userQuery = messages[messages.length - 1]?.content || "";

  if (!apiKey) {
    const mockResponse = getMockOpenAIResponse(userQuery, systemPrompt);
    return childSafetySanitize(mockResponse);
  }

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "gpt-4o",
        max_tokens: 1500,
        temperature: 0.7,
        messages: [
          { role: "system", content: systemPrompt },
          ...messages.map(m => ({ role: m.role, content: m.content }))
        ]
      })
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error?.message || "OpenAI API Request failed");
    }

    const data = await response.json();
    const rawText = data.choices?.[0]?.message?.content || "";
    return childSafetySanitize(rawText);
  } catch (error: any) {
    console.error("OpenAI API call failed, falling back to Mock:", error.message);
    return childSafetySanitize(getMockOpenAIResponse(userQuery, systemPrompt));
  }
}

/**
 * Intelligent Local Mock Generator mimicking OpenAI's coding & logic tutoring voice
 */
function getMockOpenAIResponse(query: string, systemPrompt: string): string {
  const lowerQuery = query.toLowerCase();
  
  // Extract student details if present
  const studentMatch = systemPrompt.match(/Current student: ([^,]+), Grade ([^,]+)/);
  const studentName = studentMatch ? studentMatch[1] : "Coder";

  // Coding & loops
  if (lowerQuery.includes("code") || lowerQuery.includes("python") || lowerQuery.includes("loop") || lowerQuery.includes("html") || lowerQuery.includes("javascript")) {
    return `Hello Future Developer ${studentName}! 💻 Let's look at one of the coolest concepts in programming: **The "For" Loop**! 🔄

Imagine you are a robot 🤖 and I tell you: *"Clap your hands 5 times."* Instead of me writing "clap" five separate times, we write a **loop**!

Here is how we write it in **Python**:

\`\`\`python
# A simple robot loop to clap hands 5 times!
for clap in range(5):
    print("👏 Clap!")
\`\`\`

🔍 **How it works step-by-step**:
1. \`for clap in range(5)\`: This tells Python, *"Repeat the code inside exactly 5 times!"*
2. \`print("👏 Clap!")\`: The robot claps and says "Clap!" on the screen.
3. The computer keeps track of counts (starting from 0, 1, 2, 3, 4) and then cleanly stops!

Isn't it much easier to write 2 lines of code instead of 5? That's the power of automation! 🌟

Let's test your logic: if we change \`range(5)\` to \`range(3)\`, how many times will our robot clap? Give it a guess! 🤖✨`;
  }

  // Logic & Riddles
  if (lowerQuery.includes("riddle") || lowerQuery.includes("logic") || lowerQuery.includes("puzzle")) {
    return `Hey there, Logic Detective ${studentName}! 🕵️‍♂️ Let's exercise those brain muscles with a classic critical reasoning puzzle! 🧠

**The Riddle**:
*"I have keys but no locks. I have space but no room. You can enter but you can't go outside. What am I?"*

💡 **Let's think together**:
- *Keys but no locks*? (Not house keys or car keys...)
- *Space but no room*? (Not cosmic outer space or empty rooms...)
- *Enter but can't go outside*? (Like pressing the 'Enter' key on something...)

Have you guessed it yet? 
It is a **Keyboard**! ⌨️
* It has letters and numbers (called keys!).
* It has a Spacebar (space!).
* It has an Enter key!

Logic is all about looking at clues from different angles! 📐
Would you like to try another math riddle, or solve a coding challenge next? 🚀`;
  }

  // Default Fallback
  return `Hi ${studentName}! 🧠 I am **KidMind AI (Reasoning Mode)**. 

I'm optimized for:
💻 **Coding & Programming**: HTML, CSS, JavaScript, Python tutorials.
🧩 **Logic & Puzzles**: Math puzzles, word riddles, critical thinking.
📐 **Scientific Proofs**: Physics and chemistry logic derivations.

What complex topic are we going to break down and solve today? Give me your query! 🚀`;
}
