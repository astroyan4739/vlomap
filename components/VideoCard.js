'use client'

import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'

export function formatViewCount(n) {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + 'M'
  if (n >= 1_000) return (n / 1_000).toFixed(0) + 'K'
  return n.toString()
}

export function formatRelativeDate(isoString) {
  const days = (Date.now() - new Date(isoString).getTime()) / (1000 * 60 * 60 * 24)
  if (days >= 365) return Math.floor(days / 365) + ' years ago'
  if (days >= 30) return Math.floor(days / 30) + ' months ago'
  if (days >= 7) return Math.floor(days / 7) + ' weeks ago'
  return Math.floor(days) + ' days ago'
}

function HeartIcon({ filled }) {
  if (filled) {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    )
  }
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  )
}

export default function VideoCard({ video, onPlay, isBookmarked, onBookmarkToggle }) {
  const [pulse, setPulse] = useState(false)
  const prevBookmarked = useRef(isBookmarked)

  useEffect(() => {
    if (isBookmarked && !prevBookmarked.current) {
      setPulse(true)
      const t = setTimeout(() => setPulse(false), 200)
      prevBookmarked.current = true
      return () => clearTimeout(t)
    }
    prevBookmarked.current = isBookmarked
  }, [isBookmarked])

  return (
    <div
      className="bg-[#111111] border border-white/[0.08] rounded-lg overflow-hidden cursor-pointer transition-all duration-150 hover:border-white/[0.18]"
      onClick={() => onPlay(video.id)}
    >
      {/* Thumbnail */}
      <Image
        src={video.thumbnail}
        alt={video.title}
        width={480}
        height={270}
        className="w-full object-cover rounded-t-lg"
      />

      {/* Body */}
      <div className="p-3">
        <p className="text-sm text-white line-clamp-2 leading-snug">{video.title}</p>
        <p className="text-xs text-white/50 mt-1">{video.channelName}</p>

        <div className="flex items-center justify-between mt-2">
          <span className="text-xs text-white/40">
            {formatViewCount(video.viewCount)} · {formatRelativeDate(video.publishedAt)}
          </span>

          <button
            onClick={(e) => {
              e.stopPropagation()
              onBookmarkToggle()
            }}
            className={[
              'transition-transform duration-150',
              pulse ? 'scale-125' : 'scale-100',
              isBookmarked ? 'text-white' : 'text-white/40 hover:text-white/70',
            ].join(' ')}
            aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark video'}
          >
            <HeartIcon filled={isBookmarked} />
          </button>
        </div>
      </div>
    </div>
  )
}
