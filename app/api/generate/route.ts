import { NextResponse } from "next/server";

type Payload = {
  gender?: string;
  domain?: "clothing" | "home";
  category?: string;
  object?: string;
  inspo?: string;
  colors?: string;
  materials?: string;
  extra?: string;
};

function buildUserPrompt(p: Payload) {
  const lines: string[] = [];
  lines.push(`Target: ${p.domain === "home" ? "home goods" : "clothing/accessories"}`);
  lines.push(`Gender: ${p.gender || "women"}`);
  if (p.domain === "home") lines.push(`Object/room: ${p.object || ""}`);
  if (p.domain === "clothing") lines.push(`Category: ${p.category || ""}`);
  if (p.inspo) lines.push(`Inspiration: ${p.inspo}`);
  if (p.colors) lines.push(`Colors: ${p.colors}`);
  if (p.materials) lines.push(`Materials/details: ${p.materials}`);
  if (p.extra) lines.push(`Extra: ${p.extra}`);
  return lines.join("\n");
}

const SYSTEM = `You generate Chinese search keywords for Pinduoduo based on an English shopping description.
Return ONLY valid JSON with keys:
- chinese_keywords: string  (Simplified Chinese keywords separated by spaces, suitable for Pinduoduo search. Keep it short: 4 to 10 tokens.)
- english_translation: string (English meaning of the Chinese keywords, natural and short)
Optional:
- notes: string (tiny tip like "try adding 尺码" or "try adding 冬季" etc.)

Rules:
- Use Simplified Chinese.
- Prefer common shopping terms used in Chinese e-commerce.
- Do not include any other keys.
- Do not include markdown, code fences, or extra text.`;

export async function POST(req: Request) {
  try {
    const payload = (await req.json()) as Payload;

    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "Missing ANTHROPIC_API_KEY. Add it to .env.local and Vercel project settings." },
        { status: 500 }
      );
    }

    const model = process.env.ANTHROPIC_MODEL || "claude-sonnet-4-6";

    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "anthropic-version": "2023-06-01",
        "x-api-key": apiKey,
      },
      body: JSON.stringify({
        model,
        max_tokens: 240,
        temperature: 0.2,
        system: SYSTEM,
        messages: [
          {
            role: "user",
            content: buildUserPrompt(payload),
          },
        ],
      }),
    });

    const raw = await res.json();

    if (!res.ok) {
      return NextResponse.json(
        { error: raw?.error?.message || "Anthropic request failed", details: raw },
        { status: 500 }
      );
    }

    const text = raw?.content?.[0]?.text ?? "";
    // Attempt to parse JSON from model output
    let parsed: any = null;
    try {
      parsed = JSON.parse(text);
    } catch {
      // Try to salvage if the model wrapped extra text
      const match = text.match(/\{[\s\S]*\}/);
      if (match) parsed = JSON.parse(match[0]);
    }

    if (!parsed?.chinese_keywords || !parsed?.english_translation) {
      return NextResponse.json(
        { error: "Model returned an unexpected format", details: { text } },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        chinese_keywords: String(parsed.chinese_keywords).trim(),
        english_translation: String(parsed.english_translation).trim(),
        notes: parsed.notes ? String(parsed.notes).trim() : undefined,
      },
      { status: 200 }
    );
  } catch (e: any) {
    return NextResponse.json({ error: e?.message || "Server error" }, { status: 500 });
  }
}

export const runtime = "nodejs";
