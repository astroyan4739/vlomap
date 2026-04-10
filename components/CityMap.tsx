'use client'

import { useEffect } from 'react'
import { Map, AdvancedMarker, useMap } from '@vis.gl/react-google-maps'
import { getCitiesByCountry, COUNTRY_CENTERS } from '@/lib/cities'

interface City {
  id: string
  country: string
  label: string
  query: string
  lat: number
  lng: number
  zoom: number
}

interface CityMapProps {
  country: string
  selectedCityId: string | null
  onCitySelect: (city: City) => void
}

function MapController({ country }: { country: string }) {
  const map = useMap()
  const center = COUNTRY_CENTERS[country as keyof typeof COUNTRY_CENTERS]

  useEffect(() => {
    if (!map || !center) return
    map.panTo({ lat: center.lat, lng: center.lng })
    map.setZoom(center.zoom)
  }, [country])

  return null
}

export default function CityMap({ country, selectedCityId, onCitySelect }: CityMapProps) {
  const cities = getCitiesByCountry(country)
  const center = COUNTRY_CENTERS[country as keyof typeof COUNTRY_CENTERS]

  return (
    <Map
      defaultCenter={{ lat: center.lat, lng: center.lng }}
      defaultZoom={center.zoom}
      mapId={process.env.NEXT_PUBLIC_GOOGLE_MAPS_MAP_ID}
      style={{ width: '100%', height: '100%' }}
      disableDefaultUI
      gestureHandling="greedy"
      colorScheme="DARK"
    >
      <MapController country={country} />

      {cities.map((city) => {
        const isSelected = city.id === selectedCityId
        return (
          <AdvancedMarker
            key={city.id}
            position={{ lat: city.lat, lng: city.lng }}
            onClick={() => onCitySelect(city)}
            title={city.label}
          >
            <div
              style={{
                background: isSelected ? '#ffffff' : 'rgba(255,255,255,0.15)',
                border: '1px solid rgba(255,255,255,0.3)',
                borderRadius: '999px',
                padding: '4px 10px',
                fontFamily: 'var(--font-mono), monospace',
                fontSize: '12px',
                color: isSelected ? '#000000' : '#ffffff',
                transform: isSelected ? 'scale(1.1)' : 'scale(1)',
                boxShadow: isSelected ? '0 2px 12px rgba(0,0,0,0.5)' : 'none',
                transition: 'all 150ms',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                userSelect: 'none',
              }}
            >
              {city.label} · 20
            </div>
          </AdvancedMarker>
        )
      })}
    </Map>
  )
}
