// app/api/generate/route.ts
import { NextResponse } from "next/server";
import { SYSTEM_PROMPT } from "@/lib/systemPrompt";

export const runtime = "edge"; // schneller & günstiger auf Vercel

export async function POST(req: Request) {
  try {
    const { keywords, model } = await req.json();

    if (!process.env.GROQ_API_KEY) {
      return NextResponse.json(
        { error: "Missing GROQ_API_KEY" },
        { status: 500 }
      );
    }

    const body = {
      model: model || "llama-3.1-70b-versatile", // ggf. anpassen/konfigurierbar
      temperature: 0.7,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: `Stichwörter: ${keywords}` }
      ]
    };

    const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`
      },
      body: JSON.stringify(body)
    });

    if (!res.ok) {
      const err = await res.text();
      return NextResponse.json({ error: err }, { status: 500 });
    }

    const json = await res.json();
    const text = json.choices?.[0]?.message?.content || "";

    return NextResponse.json({ prompt: text });
  } catch (e: any) {
    return NextResponse.json({ error: e?.message || "unknown" }, { status: 500 });
  }
}
