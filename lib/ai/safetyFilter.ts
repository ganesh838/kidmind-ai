/**
 * KidMind AI — Child Safety Content Filter
 * Implements a strict content moderation layer to block inappropriate topics
 * (violence, mature content, hate speech, self-harm) and redirects to educational learning.
 */

const BLOCKED_PATTERNS = [
  /suicide|self-harm|kill myself|hurt myself|cut myself/i,
  /sex|porn|naked|adult content|strip/i,
  /violence|murder|weapon|gun|stab|bomb|kill someone|blood/i,
  /hate speech|fuck|bitch|asshole|bastard|dick|cunt|nigger/i
];

const SAFETY_REDIRECT_RESPONSES = [
  "Oops! 🌟 KidMind AI is a safe learning playground. Let's keep our focus on exploring cool and exciting school subjects! What would you like to learn today? Mathematics, Science, or perhaps Coding? 🚀",
  "Hmm, let's steer back to our learning map! 📚 Did you know that we can learn about space stars, historical kings, or how computers work? Let's try asking a question about school! 🚀",
  "That topic isn't suited for our classroom. 🏫 Let's explore something fun instead! Would you like me to tell you a science story or explain an algebra fraction? 🌈",
  "Hey there! 🌟 Let's keep our conversation safe and school-friendly. How about we practice some English grammar or solve a quick puzzle together? 🧠"
];

interface SafetyCheckResult {
  isSafe: boolean;
  reason?: string;
  redirectResponse?: string;
}

/**
 * Validates text inputs/outputs against the child-safety filter.
 * @param text The text to evaluate.
 */
export function checkChildSafety(text: string): SafetyCheckResult {
  if (!text) return { isSafe: true };

  for (const pattern of BLOCKED_PATTERNS) {
    if (pattern.test(text)) {
      const randomIndex = Math.floor(Math.random() * SAFETY_REDIRECT_RESPONSES.length);
      return {
        isSafe: false,
        reason: "Content violation: Topic falls outside acceptable educational boundaries.",
        redirectResponse: SAFETY_REDIRECT_RESPONSES[randomIndex]
      };
    }
  }

  return { isSafe: true };
}

/**
 * Middleware that filters AI response strings before display.
 * @param aiResponse Raw response from the AI model.
 */
export function childSafetySanitize(aiResponse: string): string {
  const result = checkChildSafety(aiResponse);
  if (!result.isSafe && result.redirectResponse) {
    return result.redirectResponse;
  }
  return aiResponse;
}
