export async function POST(request: Request) {
  try {
    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      return Response.json(
        { error: "OPENAI_API_KEY is missing" },
        { status: 500 }
      );
    }

    const body = await request.json();
    const message = String(body.message || "").trim();

    if (!message || message.length > 2000) {
      return Response.json(
        { error: "Please enter a message under 2000 characters." },
        { status: 400 }
      );
    }

    const response = await fetch(
      "https://api.openai.com/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages: [
            {
              role: "system",
              content:
                "You are JARVIS, the friendly AI travel assistant for Tourify Chikmagalur in Karnataka, India. Help visitors plan trips, explore destinations, estimate budgets and understand travel routes.",
            },
            { role: "user", content: message },
          ],
          max_tokens: 500,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("OpenAI API error:", response.status, data);
      return Response.json(
        { error: data.error?.message || "OpenAI request failed" },
        { status: 502 }
      );
    }

    return Response.json({
      reply: data.choices?.[0]?.message?.content || "Please try again.",
    });
  } catch (error) {
    console.error("JARVIS server error:", error);
    return Response.json(
      { error: "JARVIS server error" },
      { status: 500 }
    );
  }
}
