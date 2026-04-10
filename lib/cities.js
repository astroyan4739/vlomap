export const CITIES = [
  // Taiwan
  {
    id: "taipei",
    country: "taiwan",
    label: "Taipei",
    query: "Taipei travel vlog",
    lat: 25.0330,
    lng: 121.5654,
    zoom: 12,
  },
  {
    id: "tainan",
    country: "taiwan",
    label: "Tainan",
    query: "Tainan travel vlog",
    lat: 22.9999,
    lng: 120.2269,
    zoom: 12,
  },
  {
    id: "hsinchu",
    country: "taiwan",
    label: "Hsinchu",
    query: "Hsinchu travel vlog",
    lat: 24.8138,
    lng: 120.9675,
    zoom: 12,
  },

  // Japan
  {
    id: "tokyo",
    country: "japan",
    label: "Tokyo",
    query: "Tokyo travel vlog",
    lat: 35.6895,
    lng: 139.6917,
    zoom: 11,
  },
  {
    id: "osaka",
    country: "japan",
    label: "Osaka",
    query: "Osaka travel vlog",
    lat: 34.6937,
    lng: 135.5023,
    zoom: 12,
  },
  {
    id: "kyoto",
    country: "japan",
    label: "Kyoto",
    query: "Kyoto travel vlog",
    lat: 35.0116,
    lng: 135.7681,
    zoom: 12,
  },

  // United Kingdom
  {
    id: "london",
    country: "uk",
    label: "London",
    query: "London travel vlog",
    lat: 51.5074,
    lng: -0.1278,
    zoom: 11,
  },
  {
    id: "edinburgh",
    country: "uk",
    label: "Edinburgh",
    query: "Edinburgh travel vlog",
    lat: 55.9533,
    lng: -3.1883,
    zoom: 12,
  },
  {
    id: "manchester",
    country: "uk",
    label: "Manchester",
    query: "Manchester travel vlog",
    lat: 53.4808,
    lng: -2.2426,
    zoom: 12,
  },
]

// Helper: get all cities for a given country
export function getCitiesByCountry(country) {
  return CITIES.filter(c => c.country === country)
}

// Helper: get a single city by id
export function getCityById(id) {
  return CITIES.find(c => c.id === id)
}

// Country center coordinates — used to zoom out to country level
export const COUNTRY_CENTERS = {
  taiwan: { lat: 23.6978, lng: 120.9605, zoom: 8 },
  japan:  { lat: 36.2048, lng: 138.2529, zoom: 6 },
  uk:     { lat: 55.3781, lng: -3.4360,  zoom: 6 },
}
