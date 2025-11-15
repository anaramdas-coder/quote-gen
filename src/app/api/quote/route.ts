import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const QUOTABLE_URL = "https://api.quotable.io/random?tags=inspirational|success";

const FALLBACK_QUOTES = [
  {
    text: "The best view comes after the hardest climb.",
    author: "Unknown",
  },
  {
    text: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
    author: "Winston Churchill",
  },
  {
    text: "Believe you can and you're halfway there.",
    author: "Theodore Roosevelt",
  },
  {
    text: "Do something today that your future self will thank you for.",
    author: "Unknown",
  },
  {
    text: "Great things are done when men and mountains meet.",
    author: "William Blake",
  },
];

function pickFallbackQuote() {
  return FALLBACK_QUOTES[Math.floor(Math.random() * FALLBACK_QUOTES.length)];
}

async function buildMountainImageUrl(): Promise<string> {
  // Curated list of verified Canadian scenery Unsplash photo IDs
  // These are direct image URLs that work without API keys
  const canadianPhotoIds = [
    '1506905925346-21bda4d32df4', // Banff
    '1519681393784-d120267933ba', // Lake Louise
    '1472214103451-9374bd1c7980', // Moraine Lake
    '1469474968028-56623f02e42e', // Rockies
    '1441974231531-c6227db76b6e', // Jasper
    '1470071459604-3b5ec3a7fe05', // Wilderness
    '1501594907352-04cda38ebc29', // Mountains
    '1518837695005-2083093ee35b', // Landscape
    '1464822759844-d150ad6d0cfa', // Vista
    '1506905925346-21bda4d32df4', // Peaks
    '1519681393784-d120267933ba', // Lakes
    '1472214103451-9374bd1c7980', // Nature
    '1469474968028-56623f02e42e', // Autumn
    '1441974231531-c6227db76b6e', // Coast
    '1470071459604-3b5ec3a7fe05', // Prairies
    '1501594907352-04cda38ebc29', // Falls
    '1518837695005-2083093ee35b', // Vancouver
    '1464822759844-d150ad6d0cfa', // Whistler
  ];
  
  // Pick a random photo ID
  const randomIndex = Math.floor(Math.random() * canadianPhotoIds.length);
  const photoId = canadianPhotoIds[randomIndex];
  
  // Return direct Unsplash image URL with cache buster
  return `https://images.unsplash.com/photo-${photoId}?w=1920&h=1080&fit=crop&q=80&_t=${Date.now()}`;
}

export async function GET() {
  try {
    const response = await fetch(QUOTABLE_URL, {
      headers: {
        Accept: "application/json",
      },
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch quote: ${response.status}`);
    }

    const payload = (await response.json()) as {
      content?: string;
      author?: string;
    };

    const quoteText = payload.content?.trim();
    const author = payload.author?.trim() || "Unknown";

    if (!quoteText) {
      throw new Error("Quote payload was empty");
    }

    const imageUrl = await buildMountainImageUrl();

    return NextResponse.json({
      text: quoteText,
      author,
      imageUrl,
    });
  } catch (error) {
    console.error("Quote fetch failed", error);
    const fallback = pickFallbackQuote();
    const imageUrl = await buildMountainImageUrl();

    return NextResponse.json(
      {
        text: fallback.text,
        author: fallback.author,
        imageUrl,
      },
      { status: 200 }
    );
  }
}
