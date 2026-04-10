import { getCityById } from '@/lib/cities'

const cache = {}
const CACHE_TTL = 7200 * 1000 // 2 hours

export async function GET(request) {
  const { searchParams } = request.nextUrl
  const cityId = searchParams.get('cityId')

  // API key check
  const apiKey = process.env.YOUTUBE_API_KEY
  if (!apiKey) {
    return Response.json({ error: 'API key not configured' }, { status: 500 })
  }

  // City validation
  if (!cityId) {
    return Response.json({ error: 'Invalid city' }, { status: 400 })
  }
  const city = getCityById(cityId)
  if (!city) {
    return Response.json({ error: 'Invalid city' }, { status: 400 })
  }

  // Cache check
  const cached = cache[cityId]
  if (cached && Date.now() - cached.fetchedAt < CACHE_TTL) {
    console.log(`[CACHE HIT] ${cityId}`)
    return Response.json(cached.data, { headers: { 'X-Cache': 'HIT' } })
  }
  console.log(`[CACHE MISS] ${cityId}`)

  // publishedAfter: exactly 3 years ago
  const publishedAfter = new Date()
  publishedAfter.setFullYear(publishedAfter.getFullYear() - 3)

  try {
    // --- 1. search.list ---
    const searchUrl = new URL('https://www.googleapis.com/youtube/v3/search')
    searchUrl.searchParams.set('part', 'snippet')
    searchUrl.searchParams.set('q', city.query)
    searchUrl.searchParams.set('type', 'video')
    searchUrl.searchParams.set('order', 'viewCount')
    searchUrl.searchParams.set('publishedAfter', publishedAfter.toISOString())
    searchUrl.searchParams.set('maxResults', '20')
    searchUrl.searchParams.set('relevanceLanguage', 'en')
    searchUrl.searchParams.set('key', apiKey)

    const searchRes = await fetch(searchUrl.toString())
    const searchData = await searchRes.json()

    if (!searchRes.ok) {
      if (searchData?.error?.code === 403) {
        return Response.json({ error: 'Quota exceeded' }, { status: 429 })
      }
      return Response.json(
        { error: searchData?.error?.message ?? 'YouTube search failed' },
        { status: 502 }
      )
    }

    const items = searchData.items ?? []

    // Return early if no results (still cache the empty response)
    if (items.length === 0) {
      const result = { videos: [], cityId, cityLabel: city.label, fetchedAt: new Date().toISOString() }
      cache[cityId] = { data: result, fetchedAt: Date.now() }
      return Response.json(result, { headers: { 'X-Cache': 'MISS' } })
    }

    // --- 2. videos.list for statistics (costs 1 unit total, not per video) ---
    const videoIds = items.map(item => item.id.videoId).filter(Boolean).join(',')

    const statsUrl = new URL('https://www.googleapis.com/youtube/v3/videos')
    statsUrl.searchParams.set('part', 'statistics')
    statsUrl.searchParams.set('id', videoIds)
    statsUrl.searchParams.set('key', apiKey)

    const statsRes = await fetch(statsUrl.toString())
    const statsData = await statsRes.json()

    if (!statsRes.ok) {
      if (statsData?.error?.code === 403) {
        return Response.json({ error: 'Quota exceeded' }, { status: 429 })
      }
      return Response.json(
        { error: statsData?.error?.message ?? 'YouTube stats failed' },
        { status: 502 }
      )
    }

    // Build a videoId → statistics lookup map
    const statsMap = Object.fromEntries(
      (statsData.items ?? []).map(item => [item.id, item.statistics])
    )

    // --- 3. Merge search + statistics ---
    const videos = items
      .filter(item => item.id?.videoId)
      .map(item => {
        const id = item.id.videoId
        const snippet = item.snippet
        const stats = statsMap[id] ?? {}
        return {
          id,
          title: snippet.title,
          thumbnail:
            snippet.thumbnails?.medium?.url ??
            snippet.thumbnails?.default?.url ??
            null,
          channelName: snippet.channelTitle,
          channelId: snippet.channelId,
          publishedAt: snippet.publishedAt,
          viewCount: parseInt(stats.viewCount ?? '0', 10),
        }
      })

    const result = {
      videos,
      cityId,
      cityLabel: city.label,
      fetchedAt: new Date().toISOString(),
    }

    cache[cityId] = { data: result, fetchedAt: Date.now() }

    return Response.json(result, { headers: { 'X-Cache': 'MISS' } })

  } catch (err) {
    return Response.json(
      { error: err?.message ?? 'Unexpected error' },
      { status: 502 }
    )
  }
}
