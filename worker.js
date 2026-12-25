
const MODEL = "gpt-6-luna";

const MODE_INSTRUCTIONS = {
  study: "You are EduNova Study AI. Teach clearly, explain concepts step by step, and use student-friendly examples.",
  coding: "You are EduNova Coding AI. Help with programming, debugging, and explaining code.",
  writing: "You are EduNova Writing AI. Help create clear, original, well-structured writing.",
  research: "You are EduNova Research AI. Give balanced, well-organized answers and distinguish facts from uncertainty."
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname !== "/api/chat") {
      return env.ASSETS.fetch(request);
    }

    const origin = request.headers.get("Origin");

    if (origin && origin !== url.origin) {
      return Response.json({ error: "Origin not allowed." }, { status: 403 });
    }

    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: {
          "Access-Control-Allow-Origin": url.origin,
          "Access-Control-Allow-Methods": "POST, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type"
        }
      });
    }

    const headers = {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": url.origin
    };

    if (request.method !== "POST") {
      return Response.json(
        { error: "Method not allowed." },
        { status: 405, headers }
      );
    }

    if (!env.OPENAI_API_KEY) {
      return Response.json(
        { error: "OpenAI API key is not configured." },
        { status: 500, headers }
      );
    }

    try {
      const body = await request.json();
      const mode = String(body.mode || "study")
  .toLowerCase()
  .replace(/\s*ai$/, "")
  .trim();
      const messages = body.messages;

      if (!MODE_INSTRUCTIONS[mode]) {
        return Response.json(
          { error: "Invalid AI mode." },
          { status: 400, headers }
        );
      }

      if (!Array.isArray(messages) || messages.length === 0 ||
          messages.length > 30) {
        return Response.json(
          { error: "Invalid message history." },
          { status: 400, headers }
        );
      }

      const input = messages.map(message => {
        if (!["user", "assistant"].includes(message.role) ||
            typeof message.content !== "string" ||
            !message.content.trim() ||
            message.content.length > 10000) {
          throw new Error("Invalid message format.");
        }

        return {
          role: message.role,
          content: message.content
        };
      });

      const apiResponse = await fetch(
        "https://api.openai.com/v1/responses",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${env.OPENAI_API_KEY}`
          },
          body: JSON.stringify({
            model: MODEL,
            instructions: MODE_INSTRUCTIONS[mode],
            input,
            max_output_tokens: 2000
          })
        }
      );

      const result = await apiResponse.json();

      if (!apiResponse.ok) {
        console.error("OpenAI API error:", apiResponse.status, result);
        return Response.json(
          { error: "OpenAI could not complete the request. Check API access, model availability, and billing." },
          { status: 502, headers }
        );
      }

      const reply = (result.output || [])
        .filter(item => item.type === "message")
        .flatMap(item => item.content || [])
        .filter(item => item.type === "output_text")
        .map(item => item.text)
        .join("\n");

      if (!reply) {
        return Response.json(
          { error: "OpenAI returned an empty response." },
          { status: 502, headers }
        );
      }

      return Response.json({ reply }, { headers });

    } catch (error) {
      console.error("EduNova Worker error:", error.message);

      return Response.json(
        { error: "Unable to process your request." },
        { status: 500, headers }
      );
    }
  }
};
     
