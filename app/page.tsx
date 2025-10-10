// app/page.tsx
"use client";
import { useState } from "react";
export default function Home() {
  const [keywords, setKeywords] = useState("");
  const [model, setModel] = useState("llama-3.3-70b-versatile");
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
        Gib Stichwörter ein und lass dir einen detaillierten Prompt für Sora generieren, inklusive Audio‑Beschreibung.
      </p>
      <form onSubmit={onGenerate} style={{ marginBottom: 24 }}>
        <label style={{ display: "block", marginBottom: 8, fontWeight: 600 }}>
          Keywords / Hauptidee
        </label>
        <input
          type="text"
          value={keywords}
          onChange={(e) => setKeywords(e.target.value)}
          placeholder="z. B. 'futuristic city with flying cars'"
          style={{
            width: "100%",
            padding: "10px 12px",
            fontSize: 16,
            borderRadius: 6,
            border: "1px solid #ccc"
          }}
        />
        <label style={{ display: "block", marginTop: 16, marginBottom: 8, fontWeight: 600 }}>
          LLM‑Modell
        </label>
        <select
          value={model}
          onChange={(e) => setModel(e.target.value)}
          style={{
            width: "100%",
            padding: "10px 12px",
            fontSize: 16,
            borderRadius: 6,
            border: "1px solid #ccc"
          }}
        >
          <option value="llama-3.3-70b-versatile">Llama 3.3 70B Versatile</option>
          <option value="llama-3.1-70b-versatile">Llama 3.1 70B Versatile (veraltet)</option>
        </select>
        <button
          type="submit"
          disabled={loading || !keywords.trim()}
          style={{
            marginTop: 16,
            padding: "12px 20px",
            fontSize: 16,
            fontWeight: 700,
            borderRadius: 6,
            border: "none",
            background: loading ? "#999" : "#0070f3",
            color: "#fff",
            cursor: loading ? "not-allowed" : "pointer"
          }}
        >
          {loading ? "Lädt..." : "Prompt generieren"}
        </button>
      </form>
      {result && (
        <div
          style={{
            padding: 16,
            background: "#f5f5f5",
            borderRadius: 6,
            whiteSpace: "pre-wrap",
            lineHeight: 1.6
          }}
        >
          {result}
        </div>
      )}
    </main>
  );
}
