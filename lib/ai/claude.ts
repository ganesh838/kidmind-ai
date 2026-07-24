/**
 * KidMind AI — Anthropic Claude Wrapper
 * Serves as the primary tutor, detailed explanations engine, and homework solver.
 * Falls back to an intelligent mock response generator if ANTHROPIC_API_KEY is missing.
 */

import { childSafetySanitize } from "./safetyFilter";

/**
 * Interface for AI request messages.
 */
export interface AIMessage {
  role: "user" | "assistant" | "system";
  content: string;
}

/**
 * Calls Claude Sonnet 3.5 API or triggers the local simulation fallback.
 * @param systemPrompt Instructions defining KidMind persona, grade context, and mode.
 * @param messages Historical conversation array.
 */
export async function callClaude(
  systemPrompt: string,
  messages: AIMessage[]
): Promise<string> {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  const userQuery = messages[messages.length - 1]?.content || "";

  if (!apiKey) {
    // Return simulated Claude response
    const mockResponse = getMockClaudeResponse(userQuery, systemPrompt);
    return childSafetySanitize(mockResponse);
  }

  try {
    const formattedMessages = messages.map(m => ({
      role: m.role === "system" ? "user" : m.role,
      content: m.content
    }));

    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
        "content-type": "application/json"
      },
      body: JSON.stringify({
        model: "claude-3-5-sonnet-20241022",
        max_tokens: 1500,
        system: systemPrompt,
        messages: formattedMessages
      })
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error?.message || "Anthropic API Request failed");
    }

    const data = await response.json();
    const rawText = data.content?.[0]?.text || "";
    return childSafetySanitize(rawText);
  } catch (error: any) {
    console.error("Claude API call failed, falling back to Mock:", error.message);
    return childSafetySanitize(getMockClaudeResponse(userQuery, systemPrompt));
  }
}

/**
 * Intelligent Local Mock Generator mimicking Claude Sonnet's teaching voice
 */
function getMockClaudeResponse(query: string, systemPrompt: string): string {
  const lowerQuery = query.toLowerCase();
  
  // Extract student details if present in systemPrompt
  const studentMatch = systemPrompt.match(/Current student: ([^,]+), Grade ([^,]+), Board ([^,]+)/);
  const studentName = studentMatch ? studentMatch[1] : "Explorer";
  const studentGrade = studentMatch ? studentMatch[2] : "6";
  const studentBoard = studentMatch ? studentMatch[3] : "CBSE";

  // Math Solvers
  if (lowerQuery.includes("fraction") || lowerQuery.includes("/") || lowerQuery.includes("divide")) {
    return `Hello ${studentName}! 🌟 Fractions are just like slicing up a delicious, fresh pizza! 🍕
Let's solve your question step-by-step together!

1️⃣ **Step 1: Understand the parts**
   A fraction has two parts:
   * The **Numerator** (top number) = How many slices you have.
   * The **Denominator** (bottom number) = The total slices the pizza is cut into.

2️⃣ **Step 2: Let's do the math**
   If you have 2/4 of a pizza, it means you have 2 slices out of 4 total parts.
   If we divide both the top and bottom by 2 (finding the Greatest Common Divisor), we get:
   $$\\frac{2 \\div 2}{4 \\div 2} = \\frac{1}{2}$$
   
3️⃣ **Step 3: Conclusion**
   So, 2/4 is exactly equal to **1/2 (Half)**! You get half the pizza! 🍕✨

Isn't math amazing when we relate it to food? 😋
Try this: If we cut a cake into 8 pieces and eat 4, what fraction of the cake did we eat? Let me know your guess! 🚀`;
  }

  if (lowerQuery.includes("algebra") || lowerQuery.includes("solve for x") || lowerQuery.includes("equation") || lowerQuery.includes("x +")) {
    return `Hey ${studentName}! 🪐 Algebra is like a detective mystery game, where **x** is our hidden treasure chest! 🏴‍☠️ Let's crack this code!

Let's say we have:
$$x + 5 = 12$$

1️⃣ **Step 1: Isolate the Variable**
   To find what is inside the treasure chest ($x$), we need to get it all by itself on the left side. 

2️⃣ **Step 2: Use Inverse Operations**
   Since $5$ is added to $x$, we do the opposite. We subtract $5$ from BOTH sides of the equation to keep it perfectly balanced ⚖️:
   $$x + 5 - 5 = 12 - 5$$
   $$x = 7$$

3️⃣ **Step 3: Double Check!**
   Let's replace $x$ with $7$:
   $$7 + 5 = 12$$
   Yes! It is 100% correct! 🏆

You solved it like a master codebreaker! 💻
Do you want to try one? If $2x = 10$, what do you think $x$ equals? (Hint: Do the opposite of multiplication!) 🧠✨`;
  }

  // Science topics
  if (lowerQuery.includes("photosynthesis") || lowerQuery.includes("plant") || lowerQuery.includes("sun")) {
    return `Hello ${studentName}! 🍃 Did you know plants are like tiny green chefs that cook their own food? 🧑‍🍳 This magical kitchen process is called **Photosynthesis**! 

Here is how their magical recipe works:

☀️ **Ingredient 1: Sunlight** — Sunlight acts as the stove, providing energy!
💨 **Ingredient 2: Carbon Dioxide** — Taken in from the air (the gas we breathe out!).
💧 **Ingredient 3: Water** — Sucked up by the roots from the soil.

🥬 **The Cooking Process**:
The plant uses green pigment called **chlorophyll** (which is like their cooking pan) to mix sunlight, water, and carbon dioxide together. 

🍓 **The Output**:
Out comes delicious **Glucose** (sugar energy for the plant to grow) and fresh **Oxygen** (which they release back into the air for us to breathe!).

Isn't it beautiful how plants help us breathe while they cook? 🌳🌬️
Would you like to know how plants drink water against gravity, or should we talk about flower parts next? 🌸🚀`;
  }

  // English topics
  if (lowerQuery.includes("noun") || lowerQuery.includes("verb") || lowerQuery.includes("grammar") || lowerQuery.includes("adjective")) {
    return `Hi ${studentName}! 📝 English grammar is like building a castle with LEGO blocks! Each block has a specific job. Let's look at the three most common blocks:

🦁 **1. Nouns (Naming Words)**:
These are names of people, places, animals, or things. 
*Example*: **Rahul** took his **dog** to the **Taj Mahal** with a **camera**. (Rahul, dog, Taj Mahal, camera are nouns!).

🏃‍♂️ **2. Verbs (Action Words)**:
These show what is happening!
*Example*: The lion **roared** and **jumped** across the river. (roared, jumped are actions!).

🎨 **3. Adjectives (Describing Words)**:
These add color and details to our nouns.
*Example*: The **clever** monkey found a **sweet, yellow** banana. (clever, sweet, yellow describe the monkey and banana!).

Let's play a quick game! Can you name the action word (verb) in this sentence: *"The astronaut flew into space."*? 🚀🌟`;
  }

  // General Chit Chat / Default fallback
  return `Hi ${studentName}! 🌟 I am **KidMind AI**, your dedicated AI learning helper! I'm tuned to your ${studentBoard} Grade ${studentGrade} curriculum. 📚

I'm ready to explain anything you're curious about! We can:
🧠 **Solve Math problems** step-by-step.
🌌 **Explore Science** stars, planets, and molecules.
📖 **Learn History** as exciting adventure stories.
💻 **Practice Coding** or grammar!

What subject are we going to conquer today? Drop a question or choose one of the topic chips below! 🚀 Let's make learning super fun! ✨`;
}
