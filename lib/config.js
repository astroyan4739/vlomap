export const cities = [
  { id: "taiwan", label: "Taiwan", query: "Taiwan travel vlog", lat: 23.6978, lng: 120.9605 },
  { id: "japan", label: "Japan", query: "Japan travel vlog", lat: 36.2048, lng: 138.2529 },
  { id: "uk", label: "United Kingdom", query: "UK travel vlog", lat: 55.3781, lng: -3.4360 },
];

function getYoutubeApiKey() {
  const key = process.env.YOUTUBE_API_KEY;
  if (!key) {
    throw new Error(
      "Missing YOUTUBE_API_KEY environment variable. Add it to .env.local."
    );
  }
  return key;
}

const config = {
  get youtubeApiKey() {
    return getYoutubeApiKey();
  },
  googleMapsKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY,
  cities,
};

export default config;
