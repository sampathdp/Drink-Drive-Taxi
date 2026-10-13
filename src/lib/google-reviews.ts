import "server-only";
import { siteConfig } from "@/config/site";
import type { Testimonial } from "@/types";

/**
 * Latest Google reviews via the Google Places API (New).
 *
 * Needs GOOGLE_PLACES_API_KEY (server-side only, with "Places API (New)" enabled).
 * GOOGLE_PLACE_ID is optional but recommended — without it the place is looked up
 * by name on every revalidation, which costs an extra Text Search request.
 *
 * Google returns at most 5 reviews per place; they are sorted newest first here.
 * Returns null when not configured or on any error, so callers can fall back
 * to the sample testimonials.
 */

const API = "https://places.googleapis.com/v1";
/** Re-fetch at most every 6 hours (ISR). */
const REVALIDATE_SECONDS = 60 * 60 * 6;

export interface GoogleReviews {
  rating: number | null;
  total: number | null;
  profileUrl: string;
  reviews: Testimonial[];
}

interface PlaceReview {
  rating?: number;
  text?: { text?: string };
  originalText?: { text?: string };
  publishTime?: string;
  relativePublishTimeDescription?: string;
  authorAttribution?: { displayName?: string; uri?: string; photoUri?: string };
}

interface PlaceDetails {
  rating?: number;
  userRatingCount?: number;
  googleMapsUri?: string;
  reviews?: PlaceReview[];
}

async function findPlaceId(key: string): Promise<string | null> {
  const res = await fetch(`${API}/places:searchText`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Goog-Api-Key": key,
      "X-Goog-FieldMask": "places.id",
    },
    body: JSON.stringify({ textQuery: siteConfig.google.searchQuery, regionCode: "LK" }),
    next: { revalidate: REVALIDATE_SECONDS },
  });
  if (!res.ok) throw new Error(`Places text search failed: ${res.status}`);
  const data: { places?: { id: string }[] } = await res.json();
  return data.places?.[0]?.id ?? null;
}

export async function getGoogleReviews(): Promise<GoogleReviews | null> {
  const key = process.env.GOOGLE_PLACES_API_KEY;
  if (!key) return null;

  try {
    const placeId = process.env.GOOGLE_PLACE_ID || (await findPlaceId(key));
    if (!placeId) return null;

    const res = await fetch(`${API}/places/${encodeURIComponent(placeId)}?languageCode=en`, {
      headers: {
        "X-Goog-Api-Key": key,
        "X-Goog-FieldMask": "rating,userRatingCount,googleMapsUri,reviews",
      },
      next: { revalidate: REVALIDATE_SECONDS },
    });
    if (!res.ok) throw new Error(`Place details failed: ${res.status}`);
    const place: PlaceDetails = await res.json();

    const reviews = (place.reviews ?? [])
      .filter((r) => (r.text?.text || r.originalText?.text)?.trim())
      .sort((a, b) => Date.parse(b.publishTime ?? "") - Date.parse(a.publishTime ?? ""))
      .map<Testimonial>((r) => ({
        name: r.authorAttribution?.displayName ?? "Google user",
        role: r.relativePublishTimeDescription ?? "Google review",
        quote: (r.text?.text || r.originalText?.text || "").trim(),
        rating: r.rating,
        avatar: r.authorAttribution?.photoUri,
        authorUrl: r.authorAttribution?.uri,
        source: "google",
      }));

    return {
      rating: place.rating ?? null,
      total: place.userRatingCount ?? null,
      profileUrl: siteConfig.google.profileUrl || place.googleMapsUri || "",
      reviews,
    };
  } catch (err) {
    console.error("[google-reviews]", err);
    return null;
  }
}
