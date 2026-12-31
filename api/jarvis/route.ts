
export async function POST(request: Request) {
  try {
    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      return Response.json(
        { error: "JARVIS AI is not configured yet." },
        { status: 500 }
      );
    }

    const body = await request.json();
    const message = body.message;

    if (
      typeof message !== "string" ||
      !message.trim() ||
      message.length > 1000
    ) {
      return Response.json(
        { error: "Please enter a valid message." },
        { status: 400 }
      );
    }

    const response = await fetch(
      "https://api.openai.com/v1/responses",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: "gpt-4.1-mini",
          instructions:
            "You are JARVIS, the friendly AI travel assistant for TOURIFY CHIKMAGALUR. Help visitors explore Chikmagalur, discover destinations, homestays, coffee estates, waterfalls, packages and local products. Give clear, concise travel guidance. Never invent booking availability, prices or contact details. Be polite and helpful.",
          input: message.trim(),
          max_output_tokens: 350,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return Response.json(
        { error: "JARVIS is temporarily unavailable." },
        { status: 502 }
      );
    }

    const answer = data.output
      ?.flatMap((item: any) => item.content || [])
      .find((item: any) => item.type === "output_text")
      ?.text;

    return Response.json({
      answer: answer || "Please try asking me again."
    });

  } catch {
    return Response.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
