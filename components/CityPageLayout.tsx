'use client'

import { useState } from 'react'
import CityMap from './CityMap'
import VideoPanel from './VideoPanel'

interface CityPageLayoutProps {
  country: string
}

export default function CityPageLayout({ country }: CityPageLayoutProps) {
  const [selectedCity, setSelectedCity] = useState<any>(null)

  return (
    <div className="flex flex-col md:flex-row h-[calc(100vh-52px)]">
      {/* Map — 40% on desktop, 350px on mobile */}
      <div className="h-[350px] md:h-auto md:w-2/5 border-b border-white/[0.08] md:border-b-0 md:border-r">
        <CityMap
          country={country}
          selectedCityId={selectedCity?.id ?? null}
          onCitySelect={(city: any) => setSelectedCity(city)}
        />
      </div>

      {/* Video panel — 60% on desktop, fills rest on mobile */}
      <div className="flex-1 md:w-3/5">
        <VideoPanel
          selectedCity={selectedCity}
          country={country}
          onClose={() => setSelectedCity(null)}
        />
      </div>
    </div>
  )
}
