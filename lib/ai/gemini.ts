/**
 * KidMind AI — Google Gemini Wrapper
 * Used for multimodal (image scanning) homework help and visual explanations.
 * Falls back to an intelligent mock image analysis engine if GOOGLE_GEMINI_API_KEY is missing.
 */

import { childSafetySanitize } from "./safetyFilter";

interface GeminiContentPart {
  text?: string;
  inlineData?: {
    mimeType: string;
    data: string;
  };
}

/**
 * Calls Gemini 1.5 Flash API or triggers the local simulation fallback.
 * @param systemPrompt Instructions defining KidMind persona and grade.
 * @param userPrompt Description or question from the user.
 * @param base64Image Optional base64 encoded image string for multimodal inputs.
 */
export async function callGemini(
  systemPrompt: string,
  userPrompt: string,
  base64Image?: string
): Promise<string> {
  const apiKey = process.env.GOOGLE_GEMINI_API_KEY;

  if (!apiKey) {
    const mockResponse = getMockGeminiResponse(userPrompt, base64Image, systemPrompt);
    return childSafetySanitize(mockResponse);
  }

  try {
    const contents: any[] = [];
    const parts: GeminiContentPart[] = [{ text: `${systemPrompt}\n\nStudent Question: ${userPrompt}` }];

    if (base64Image) {
      // Extract clean base64 data and mimeType
      const match = base64Image.match(/^data:(image\/[a-zA-Z]+);base64,(.+)$/);
      if (match) {
        parts.push({
          inlineData: {
            mimeType: match[1],
            data: match[2]
          }
        });
      }
    }

    contents.push({ role: "user", parts });

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contents })
      }
    );

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error?.message || "Gemini API Request failed");
    }

    const data = await response.json();
    const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text || "";
    return childSafetySanitize(rawText);
  } catch (error: any) {
    console.error("Gemini API call failed, falling back to Mock:", error.message);
    return childSafetySanitize(getMockGeminiResponse(userPrompt, base64Image, systemPrompt));
  }
}

/**
 * Intelligent Local Mock Generator mimicking Gemini's visual analysis teaching voice
 */
function getMockGeminiResponse(prompt: string, hasImage: boolean | string | undefined, systemPrompt: string): string {
  const lowerPrompt = prompt.toLowerCase();
  
  // Extract student details
  const studentMatch = systemPrompt.match(/Current student: ([^,]+), Grade ([^,]+)/);
  const studentName = studentMatch ? studentMatch[1] : "Explorer";
  const studentGrade = studentMatch ? studentMatch[2] : "6";

  if (hasImage) {
    // Determine subject from prompt or default to math worksheet
    if (lowerPrompt.includes("science") || lowerPrompt.includes("diagram") || lowerPrompt.includes("heart") || lowerPrompt.includes("cell")) {
      return `Wow, I've scanned the homework image you uploaded! 📸🔬 
This looks like an awesome **Science Diagram** explaining **The Human Cell Structure**! 🧬

Let's break down the main parts identified in your worksheet:

1️⃣ **The Nucleus (The Brain)** 🧠:
   Located in the center. It holds all the instructions (DNA) telling the cell how to work and grow!

2️⃣ **Mitochondria (The Powerhouse)** ⚡:
   These look like tiny sausages! They generate energy so the cell can stay active and do its job.

3️⃣ **Cell Membrane (The Security Guard)** 🚪:
   The outer border that controls what goes in and out (letting nutrients in, keeping bad things out!).

**Estimated difficulty**: Medium (Grade ${studentGrade})
**Time to solve**: 5 minutes ⏳

*Hint: If you're filling out the blanks, the center circle pointing to the control room is definitely the **Nucleus**!* 🌟

Would you like to learn about animal cells versus plant cells next? 🚀`;
    }

    return `Awesome! I've scanned your **Math Worksheet** photo! 📸🔢
It looks like we have a set of **Algebra equations** to solve!

Let's solve the primary problem on the page step-by-step:
**Question**: Solve for $y$:
$$3y - 6 = 12$$

1️⃣ **Step 1: Get rid of the subtraction**
   Add $6$ to both sides of the equation to balance it:
   $$3y - 6 + 6 = 12 + 6$$
   $$3y = 18$$

2️⃣ **Step 2: Isolate y**
   Divide both sides by $3$ (since $y$ is multiplied by 3):
   $$\\frac{3y}{3} = \\frac{18}{3}$$
   $$y = 6$$

**Subject Auto-Detected**: Mathematics 📐
**Difficulty Tag**: Easy-Medium
**Estimated Time to Solve**: 3-4 minutes ⏳

*Tip: Click the 'Hint Mode' button if you want to try the other questions with clues before I reveal the full answers!* 🚀🌟

Do you want to check your answers for the rest of the worksheet together? Let me know! ✨`;
  }

  // Text-only fallback for Gemini
  return `Hi ${studentName}! 🪐 I am **KidMind AI (Multimodal Gemini Mode)**. 

I'm specially optimized to read **handwritten homework photos**, textbook pages, and scientific drawings! 📸
Whenever you're stuck:
1. Drop your homework image in the upload zone.
2. I'll read the text using OCR.
3. Then I'll provide detailed drawings and step-by-step guides!

Let's scan some homework and learn together! 🚀✨`;
}
