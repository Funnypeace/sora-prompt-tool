// app/page.tsx
"use client";
import { useState } from "react";

export default function Home() {
  const [keywords, setKeywords] = useState("");
  const [model, setModel] = useState("llama-3.1-70b-versatile");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");

  async function onGenerate(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setResult("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ keywords, model })
      });
      const data = await res.json();
      if (data?.prompt) setResult(data.prompt);
      else setResult(data?.error || "Fehler");
    } catch (err: any) {
      setResult(err?.message || "Fehler");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main style={{ maxWidth: 880, margin: "40px auto", padding: 20 }}>
      <h1 style={{ fontSize: 28, fontWeight: 800, marginBottom: 8 }}>
        Sora 2 Prompt‑Generator (mit Ton)
      </h1>
      <p style={{ opacity: 0.8, marginBottom: 24 }}>
        Stichwörter eingeben (z. B. „Cyberpunk‑Tokio, Regen, Spannung, Techno‑Sound“).
        Das Tool erzeugt einen vollständigen, filmischen Prompt mit Audio‑Hinweisen.
      </p>

      <form onSubmit={onGenerate} style={{ display: "grid", gap: 12 }}>
        <label>
          <div style={{ fontWeight: 600, marginBottom: 6 }}>Stichwörter</div>
          <textarea
            value={keywords}
            onChange={(e) => setKeywords(e.target.value)}
            rows={4}
            placeholder="Ort, Stimmung, Musik, Besonderheiten…"
            style={{ width: "100%", padding: 12 }}
            required
          />
        </label>

        <label>
          <div style={{ fontWeight: 600, marginBottom: 6 }}>Groq‑Modell</div>
          <input
            value={model}
            onChange={(e) => setModel(e.target.value)}
            placeholder="z. B. llama-3.1-70b-versatile"
            style={{ width: "100%", padding: 12 }}
          />
        </label>

        <button
          type="submit"
          disabled={loading}
          style={{
            padding: "10px 16px",
            fontWeight: 700,
            border: "1px solid #222",
            borderRadius: 8,
            cursor: loading ? "not-allowed" : "pointer"
          }}
        >
          {loading ? "Generiere…" : "Prompt erzeugen"}
        </button>
      </form>

      {result && (
        <section style={{ marginTop: 24 }}>
          <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>Ergebnis</h2>
          <pre style={{
            whiteSpace: "pre-wrap",
            background: "#0f172a",
            color: "#e2e8f0",
            padding: 16,
            borderRadius: 8,
            overflowX: "auto"
          }}>{result}</pre>
        </section>
      )}
    </main>
  );
}
