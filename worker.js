const ALLOWED_MODES = new Set(["Study AI", "Coding AI", "Writing AI", "Research AI"]);

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname !== "/api/chat") {
      return env.ASSETS.fetch(request);
    }

    if (request.method !== "POST") {
      return Response.json({ error: "Method not allowed." }, { status: 405 });
    }

    if (!env.GEMINI_API_KEY) {
      return Response.json({ error: "AI service is not configured. Add the GEMINI_API_KEY secret in Cloudflare." }, { status: 500 });
    }

    try {
      const body = await request.json();
      const mode = ALLOWED_MODES.has(body.mode) ? body.mode : "Study AI";
      if (!Array.isArray(body.messages) || body.messages.length === 0) {
        return Response.json({ error: "Please enter a message." }, { status: 400 });
      }

      const contents = body.messages.slice(-12)
        .filter(m => m && ["user", "assistant"].includes(m.role) &&
          typeof m.content === "string" && m.content.trim())
        .map(m => ({
          role: m.role === "assistant" ? "model" : "user",
          parts: [{ text: m.content.slice(0, 8000) }]
        }));

      if (!contents.length || contents[contents.length - 1].role !== "user") {
        return Response.json({ error: "Invalid conversation." }, { status: 400 });
      }

      const modeInstructions = {
        "Study AI": "Teach step by step, explain concepts simply, use examples, and help the learner understand rather than only memorise.",
        "Coding AI": "Help with programming concepts, code, debugging, and safe software development. Explain code clearly.",
        "Writing AI": "Help plan, draft, edit, and improve writing while preserving the user's intended meaning and voice.",
        "Research AI": "Give balanced, structured explanations. Distinguish established facts from uncertainty and suggest useful search terms when current sources are needed."
      };

      const result = await fetch(
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": env.GEMINI_API_KEY
          },
          body: JSON.stringify({
            systemInstruction: {
              parts: [{
                text: `You are EduNova AI, a helpful, safe educational assistant. Current mode: ${mode}. ${modeInstructions[mode]} Be accurate, respectful, age-appropriate, and transparent when uncertain. Do not claim to have browsed the web unless browsing is actually available.`
              }]
            },
            contents,
            generationConfig: { temperature: 0.7, maxOutputTokens: 2048 }
          })
        }
      );

      const data = await result.json();
      if (!result.ok) {
        // Do not expose provider response details or credentials to the browser.
        return Response.json({ error: "The AI provider could not complete the request. Check your API key and provider quota." }, { status: 502 });
      }

      const reply = data.candidates?.[0]?.content?.parts
        ?.map(part => part.text || "").join("").trim();

      if (!reply) return Response.json({ error: "The AI returned an empty response. Please try again." }, { status: 502 });
      return Response.json({ reply });
    } catch {
      return Response.json({ error: "Something went wrong while processing your message." }, { status: 500 });
    }
  }
};