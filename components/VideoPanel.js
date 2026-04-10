'use client'

import { useState, useEffect, useRef } from 'react'
import VideoCard from './VideoCard'
import VideoModal from './VideoModal'

function SkeletonCard() {
  return (
    <div className="bg-[#111111] border border-white/[0.08] rounded-lg overflow-hidden animate-pulse">
      <div className="w-full aspect-video bg-white/[0.06]" />
      <div className="p-3 space-y-2">
        <div className="h-3 bg-white/[0.06] rounded w-full" />
        <div className="h-3 bg-white/[0.06] rounded w-3/4" />
        <div className="h-2 bg-white/[0.06] rounded w-1/2 mt-3" />
      </div>
    </div>
  )
}

export default function VideoPanel({ selectedCity, country, onClose }) {
  const [videos, setVideos] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [selectedVideoId, setSelectedVideoId] = useState(null)
  const [retryCount, setRetryCount] = useState(0)
  const abortRef = useRef(null)

  useEffect(() => {
    if (!selectedCity) {
      setVideos([])
      setError(null)
      setLoading(false)
      return
    }

    // Cancel any in-flight request for the previous city
    abortRef.current?.abort()
    const controller = new AbortController()
    abortRef.current = controller

    setLoading(true)
    setError(null)
    setVideos([])

    fetch(`/api/videos?cityId=${selectedCity.id}`, { signal: controller.signal })
      .then(async (res) => {
        const data = await res.json()
        if (!res.ok) {
          const err = new Error(data.error ?? 'Unknown error')
          err.status = res.status
          throw err
        }
        return data
      })
      .then((data) => {
        setVideos(data.videos ?? [])
        setLoading(false)
      })
      .catch((err) => {
        if (err.name === 'AbortError') return
        setError({ message: err.message, status: err.status })
        setLoading(false)
      })

    return () => controller.abort()
  }, [selectedCity, retryCount])

  // ─── STATE 1: No city selected ───────────────────────────────────────────
  if (!selectedCity) {
    return (
      <div className="flex flex-col items-center justify-center h-full gap-2 px-6 text-center">
        <p className="text-xs text-white/40 tracking-widest">// select a city</p>
        <p className="text-xs text-white/25 max-w-[220px] leading-relaxed">
          click any pin on the map to explore travel videos
        </p>
      </div>
    )
  }

  // ─── STATE 4: Error ───────────────────────────────────────────────────────
  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-full gap-3 px-6 text-center">
        <p className="text-xs text-white/40 leading-relaxed">
          {error.status === 429
            ? 'daily video limit reached. come back tomorrow.'
            : "couldn't load videos. try refreshing."}
        </p>
        <button
          onClick={() => { setError(null); setRetryCount((c) => c + 1) }}
          className="text-xs text-white/40 border border-white/[0.12] rounded px-3 py-1.5 hover:border-white/20 hover:text-white/60 transition-colors"
        >
          retry
        </button>
      </div>
    )
  }

  // ─── STATE 2: Loading ─────────────────────────────────────────────────────
  if (loading) {
    return (
      <div className="flex flex-col h-full overflow-hidden">
        <div className="shrink-0 flex items-center px-4 py-3 border-b border-white/[0.08]">
          <p className="text-sm text-white">{selectedCity.label}</p>
        </div>
        <div className="flex-1 overflow-y-auto px-4 py-3 flex flex-col gap-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      </div>
    )
  }

  // ─── STATE 3: Loaded ──────────────────────────────────────────────────────
  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="shrink-0 flex items-center justify-between px-4 py-3 border-b border-white/[0.08]">
        <div className="flex items-center gap-2">
          <p className="text-sm text-white">{selectedCity.label}</p>
          <span className="text-[11px] text-white/40 border border-white/[0.1] rounded-full px-2 py-0.5 leading-none">
            {videos.length} videos
          </span>
        </div>
        <button
          onClick={onClose}
          className="text-lg leading-none text-white/30 hover:text-white/70 transition-colors"
          aria-label="Close video panel"
        >
          ×
        </button>
      </div>

      {/* Scrollable video list */}
      <div className="flex-1 overflow-y-auto px-4 py-3">
        <div className="flex flex-col gap-3">
          {videos.map((video) => (
            <VideoCard
              key={video.id}
              video={video}
              onPlay={(id) => setSelectedVideoId(id)}
              isBookmarked={false}
              onBookmarkToggle={() => {}}
            />
          ))}
        </div>

        {/* Load more — shown when results hit the 20-item cap */}
        {videos.length >= 20 && (
          <button className="w-full mt-4 py-2 text-xs text-white/30 border border-white/[0.08] rounded-lg hover:border-white/[0.18] hover:text-white/50 transition-colors">
            load more
          </button>
        )}
      </div>

      {selectedVideoId && (
        <VideoModal
          videoId={selectedVideoId}
          onClose={() => setSelectedVideoId(null)}
        />
      )}
    </div>
  )
}
