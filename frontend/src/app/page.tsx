"use client";

import { useState } from "react";

function isValidUrl(url: string): boolean {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

export default function Home() {
  const [inputUrl, setInputUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleShorten = async () => {
    setLoading(true);
    setError("");

    if (!isValidUrl(inputUrl)) {
      setError("La URL ingresada no es válida");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/shorten", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: inputUrl }),
      });

      const data = await res.json();
      if (res.ok) {
        setShortUrl(data.shortUrl);
      } else {
        setError("Error al acortar la URL");
      }
    } catch (err) {
      setError("Error de conexión");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-6 bg-gradient-to-br from-blue-50 to-indigo-100">
      <h1 className="text-3xl font-bold mb-6 text-indigo-700 drop-shadow-sm">
        Acortador de URLs
      </h1>

      <input
        type="text"
        placeholder="Ingresa la URL larga"
        value={inputUrl}
        onChange={(e) => setInputUrl(e.target.value)}
        className="w-full max-w-md p-3 border border-indigo-300 rounded bg-white text-gray-800 placeholder-gray-500 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 mb-4"
      />

      <button
        onClick={handleShorten}
        disabled={loading || !inputUrl}
        className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 transition-colors duration-200 disabled:opacity-50"
      >
        {loading ? "Acortando..." : "Acortar"}
      </button>

      {shortUrl && (
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-700 mb-2">URL corta generada:</p>
          <a
            href={shortUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-indigo-600 underline break-all"
          >
            {shortUrl}
          </a>
          <button
            onClick={() => navigator.clipboard.writeText(shortUrl)}
            className="mt-2 text-sm text-indigo-500 hover:underline"
          >
            Copiar al portapapeles
          </button>
        </div>
      )}

      {error && <p className="mt-4 text-red-500">{error}</p>}
    </main>
  );
}
