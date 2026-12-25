export default async (request) => {
  if (request.method !== "POST") return new Response("Method not allowed", { status: 405 });
  if (!process.env.OPENAI_API_KEY) return Response.json({ error: "AI service is not configured. Add OPENAI_API_KEY in your hosting provider's environment variables." }, { status: 503 });
  try {
    const body = await request.json();
    const mode = String(body.mode || "Personal Assistant").slice(0, 80);
    const message = String(body.message || "").slice(0, 12000);
    if (!message) return Response.json({ error: "Please enter a message. PDF extraction and image analysis need additional setup." }, { status: 400 });
    const instructions = `You are Niks AI, a helpful personal assistant. Current mode: ${mode}. For FMGE Medical Mentor mode, teach from first principles in simple, accurate, exam-oriented language; distinguish established facts from uncertainty; include mechanisms, high-yield points and common traps when useful. Do not replace a clinician or give definitive patient-specific diagnosis. For other modes, be practical, clear and supportive.`;
    const upstream = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: { "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ model: process.env.OPENAI_MODEL || "gpt-4.1-mini", instructions, input: message })
    });
    const result = await upstream.json();
    if (!upstream.ok) return Response.json({ error: result.error?.message || "The AI provider returned an error." }, { status: upstream.status });
    const reply = (result.output || []).flatMap(item => item.content || []).filter(part => part.type === "output_text").map(part => part.text).join("\n");
    return Response.json({ reply: reply || "I couldn't produce a text response. Please try again." });
  } catch {
    return Response.json({ error: "Unexpected server error. Please try again." }, { status: 500 });
  }
};