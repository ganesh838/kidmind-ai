/**
 * KidMind AI — Chat API Route Handler
 * Server-side endpoint mapping chat inputs to the router.
 * Includes child safety filters on input and output.
 */

import { NextResponse } from "next/server";
import { checkChildSafety } from "../../../../lib/ai/safetyFilter";
import { routeAndExecuteAI } from "../../../../lib/ai/router";

export async function POST(req: Request) {
  try {
    const { systemPrompt, messages, subject, base64Image } = await req.json();

    if (!messages || messages.length === 0) {
      return NextResponse.json({ error: "Missing conversation logs." }, { status: 400 });
    }

    const latestMessage = messages[messages.length - 1];
    const latestText = latestMessage?.content || "";

    // 1. Child Safety Check on input
    const safetyCheck = checkChildSafety(latestText);
    if (!safetyCheck.isSafe && safetyCheck.redirectResponse) {
      return NextResponse.json({
        modelName: "Groq (Llama 3)",
        response: safetyCheck.redirectResponse
      });
    }

    // 2. Proactively route query to correct model
    const aiResult = await routeAndExecuteAI(
      systemPrompt,
      messages,
      subject || "General Knowledge",
      base64Image
    );

    // 3. Child Safety Sanitize check on final output
    const sanitizedCheck = checkChildSafety(aiResult.response);
    const finalResponse = sanitizedCheck.isSafe
      ? aiResult.response
      : (sanitizedCheck.redirectResponse || aiResult.response);

    return NextResponse.json({
      modelName: aiResult.modelName,
      response: finalResponse
    });

  } catch (error: any) {
    console.error("Chat API Route Error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to solve learning context." },
      { status: 500 }
    );
  }
}
