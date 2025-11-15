"use client";

import { useCallback, useEffect, useState } from "react";

type QuotePayload = {
  text: string;
  author: string;
  imageUrl: string;
};

const FALLBACK_IMAGE = "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&h=1080&fit=crop";

export default function Home() {
  const [quote, setQuote] = useState<QuotePayload | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [backgroundImage, setBackgroundImage] = useState<string>(FALLBACK_IMAGE);

  const loadQuote = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/quote", {
        method: "GET",
        cache: "no-store",
      });

      if (!response.ok) {
        throw new Error("Failed to fetch a new quote. Please try again.");
      }

      const data = (await response.json()) as QuotePayload;
      setQuote(data);
      
      // Set background image immediately with cache buster
      if (data.imageUrl) {
        const separator = data.imageUrl.includes("?") ? "&" : "?";
        const newImageUrl = `${data.imageUrl}${separator}_t=${Date.now()}`;
        setBackgroundImage(newImageUrl);
      }
    } catch (err) {
      console.error("Error loading quote:", err);
      setError(err instanceof Error ? err.message : "Something went wrong.");
      // Set fallback image on error
      const fallback = `https://picsum.photos/1920/1080?random=${Date.now()}`;
      setBackgroundImage(fallback);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadQuote();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <main 
      style={{
        position: 'relative',
        display: 'flex',
        minHeight: '100vh',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        backgroundColor: '#020617',
      }}
    >
      {/* Background image layer */}
      <div 
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: -10,
          backgroundImage: `url("${backgroundImage}")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          transition: 'opacity 0.7s ease-out',
        }}
      >
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: 'rgba(15, 23, 42, 0.55)',
        }} />
      </div>

      <div style={{
        margin: '0 1rem',
        width: '100%',
        maxWidth: '42rem',
        borderRadius: '1.5rem',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        padding: '2.5rem',
        textAlign: 'center',
        backdropFilter: 'blur(16px)',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.4)',
      }}>
        <h1 style={{
          fontSize: '0.875rem',
          textTransform: 'uppercase',
          letterSpacing: '0.1em',
          color: '#e2e8f0',
          margin: 0,
        }}>Mountain Quotes</h1>
        <p style={{
          marginTop: '2rem',
          fontSize: '1.5rem',
          fontWeight: 300,
          lineHeight: '1.75',
          color: '#f1f5f9',
        }}>
          {isLoading && !quote ? (
            <span>Fetching your next dose of motivation…</span>
          ) : error ? (
            <span style={{ color: '#fca5a5' }}>{error}</span>
          ) : (
            quote?.text ?? "Tap the button to generate your first quote."
          )}
        </p>
        <p style={{
          marginTop: '1.5rem',
          fontSize: '0.875rem',
          fontWeight: 500,
          textTransform: 'uppercase',
          letterSpacing: '0.0875em',
          color: '#cbd5e1',
        }}>
          {quote?.author ? `— ${quote.author}` : "— Unknown"}
        </p>

        <button
          type="button"
          onClick={loadQuote}
          disabled={isLoading}
          style={{
            marginTop: '2.5rem',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: '9999px',
            backgroundColor: isLoading ? 'rgba(203, 213, 225, 0.6)' : '#f1f5f9',
            padding: '0.75rem 2rem',
            fontSize: '0.875rem',
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.075em',
            color: isLoading ? '#64748b' : '#0f172a',
            border: 'none',
            cursor: isLoading ? 'wait' : 'pointer',
            transition: 'background-color 0.2s',
          }}
          onMouseEnter={(e) => {
            if (!isLoading) {
              e.currentTarget.style.backgroundColor = '#ffffff';
            }
          }}
          onMouseLeave={(e) => {
            if (!isLoading) {
              e.currentTarget.style.backgroundColor = '#f1f5f9';
            }
          }}
        >
          {isLoading ? "Loading" : "New Quote"}
        </button>
      </div>
    </main>
  );
}
