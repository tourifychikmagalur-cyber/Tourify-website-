export async function POST(request: Request) {
  try {
    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      return Response.json(
        { error: "AI service is not configured." },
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
                "You are JARVIS, the friendly AI travel assistant for Tourify Chikmagalur in Karnataka, India. Help visitors discover Chikmagalur, Mullayanagiri, coffee estates, Hebbe Falls, travel routes, and 1, 2, or 3-day itineraries. Suggest suitable hotels and homestays, but never invent availability, prices, or confirmed bookings. Explain that booking enquiries must be confirmed by the Tourify team. Reply clearly and warmly. Reply in the language used by the visitor.",
            },
            {
              role: "user",
              content: message,
            },
          ],
          max_tokens: 500,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return Response.json(
        { error: "JARVIS could not respond. Please try again." },
        { status: 502 }
      );
    }

    return Response.json({
      reply: data.choices?.[0]?.message?.content ||
        "Sorry, I could not prepare a reply.",
    });
  } catch {
    return Response.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
