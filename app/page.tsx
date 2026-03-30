"use client";

import { useState } from "react";

export default function Home() {
  const [currentGenre, setCurrentGenre] = useState("");
  const [targetGenre, setTargetGenre] = useState("");
  const [currentSound, setCurrentSound] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult("");

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentGenre, targetGenre, currentSound }),
      });
      const data = await res.json();
      setResult(data.result);
    } catch {
      setResult("Error generating content");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white p-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold mb-2 text-center bg-gradient-to-r from-lime-400 to-lime-600 bg-clip-text text-transparent">
          AI Genre Transition
        </h1>
        <p className="text-lime-300/70 text-center mb-8 text-sm">
          Map sonic differences, transition techniques, reference artists & evolution roadmap
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-lime-300 mb-2 text-sm font-medium">Current Genre</label>
            <input
              type="text"
              value={currentGenre}
              onChange={(e) => setCurrentGenre(e.target.value)}
              placeholder="e.g., Heavy Metal"
              className="w-full bg-gray-800/50 border border-lime-500/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-lime-500/60 focus:ring-1 focus:ring-lime-500/40 transition-all"
              required
            />
          </div>

          <div>
            <label className="block text-lime-300 mb-2 text-sm font-medium">Target Genre</label>
            <input
              type="text"
              value={targetGenre}
              onChange={(e) => setTargetGenre(e.target.value)}
              placeholder="e.g., Synthwave / Electronic"
              className="w-full bg-gray-800/50 border border-lime-500/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-lime-500/60 focus:ring-1 focus:ring-lime-500/40 transition-all"
              required
            />
          </div>

          <div>
            <label className="block text-lime-300 mb-2 text-sm font-medium">Current Sound (multiline)</label>
            <textarea
              value={currentSound}
              onChange={(e) => setCurrentSound(e.target.value)}
              placeholder="e.g.,\n- Heavy distorted guitars\n- Fast double-kick drumming\n- Aggressive vocal delivery\n- Dark, minor key compositions"
              rows={4}
              className="w-full bg-gray-800/50 border border-lime-500/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-lime-500/60 focus:ring-1 focus:ring-lime-500/40 transition-all resize-none"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-lime-600 to-lime-700 hover:from-lime-500 hover:to-lime-600 disabled:from-lime-800 disabled:to-lime-900 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 shadow-lg shadow-lime-500/20 disabled:shadow-none"
          >
            {loading ? "Generating..." : "Generate Transition Roadmap"}
          </button>
        </form>

        {result && (
          <div className="mt-8 bg-gray-800/30 border border-lime-500/20 rounded-xl p-6">
            <h2 className="text-lime-300 font-semibold mb-4">Genre Transition Roadmap</h2>
            <pre className="whitespace-pre-wrap text-gray-300 text-sm font-mono leading-relaxed">
              {result}
            </pre>
          </div>
        )}
      </div>
    </main>
  );
}
