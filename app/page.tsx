'use client'

import { useState, useEffect } from 'react'
import { SearchBar } from '@/components/search-bar'
import { ProfileCard } from '@/components/profile-card'
import { RecentSearches } from '@/components/recent-searches'
import { AlertCircle, Loader2 } from 'lucide-react'

interface RobloxProfile {
  id: number
  username: string
  displayName: string
  description: string
  created: string
  isBanned: boolean
  externalAppDisplayName: string | null
  hasVerifiedBadge: boolean
  profileAvatarUrl: string
  profileBannerUrl: string
  friends: number
  followers: number
  following: number
  accountAge: string
}

const RECENT_SEARCHES_KEY = 'roblox_recent_searches'
const MAX_RECENT_SEARCHES = 5

export default function Page() {
  const [profile, setProfile] = useState<RobloxProfile | null>(null)
  const [recentSearches, setRecentSearches] = useState<string[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Load recent searches on mount
  useEffect(() => {
    const saved = localStorage.getItem(RECENT_SEARCHES_KEY)
    if (saved) {
      try {
        setRecentSearches(JSON.parse(saved))
      } catch (e) {
        console.error('[v0] Failed to parse saved searches:', e)
      }
    }
  }, [])

  const saveSearch = (username: string) => {
    setRecentSearches((prev) => {
      const filtered = prev.filter((u) => u.toLowerCase() !== username.toLowerCase())
      const updated = [username, ...filtered].slice(0, MAX_RECENT_SEARCHES)
      localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(updated))
      return updated
    })
  }

  const handleSearch = async (username: string) => {
    setIsLoading(true)
    setError(null)
    setProfile(null)

    try {
      const response = await fetch(`/api/roblox/user?username=${encodeURIComponent(username)}`)

      if (!response.ok) {
        if (response.status === 404) {
          setError(`User "${username}" not found. Please check the username and try again.`)
        } else {
          setError(`Error: ${response.statusText || 'Failed to fetch profile'}`)
        }
        return
      }

      const data: RobloxProfile = await response.json()
      setProfile(data)
      saveSearch(username)
    } catch (err) {
      console.error('[v0] Search error:', err)
      setError('Failed to fetch profile. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleClearRecentSearches = () => {
    setRecentSearches([])
    localStorage.removeItem(RECENT_SEARCHES_KEY)
  }

  return (
    <main className="min-h-screen bg-background text-foreground py-12 px-4 md:py-16">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 animate-slideInDown">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary via-accent to-primary flex items-center justify-center shadow-2xl shadow-primary/40 hover:shadow-primary/60 transition-all duration-300 group">
              <span className="text-primary-foreground font-black text-3xl group-hover:scale-110 transition-transform duration-300">R</span>
            </div>
            <div className="text-left">
              <h1 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                Roblox Profile
              </h1>
              <p className="text-sm text-accent font-semibold">Advanced Profile Checker</p>
            </div>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-medium leading-relaxed">
            Roblox checker profile with GFX and real status
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-10 animate-fadeInUp" style={{ animationDelay: '100ms' }}>
          <SearchBar onSearch={handleSearch} isLoading={isLoading} />
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="flex flex-col items-center justify-center gap-4 py-16">
            <div className="relative w-12 h-12">
              <Loader2 className="w-12 h-12 text-primary animate-spin" />
              <div className="absolute inset-0 rounded-full border-4 border-primary/20" />
            </div>
            <div className="text-center">
              <p className="text-lg font-semibold text-foreground">Fetching profile...</p>
              <p className="text-sm text-muted-foreground mt-2">This won&apos;t take long</p>
            </div>
          </div>
        )}

        {/* Error State */}
        {error && !isLoading && (
          <div className="w-full mb-8 animate-fadeInUp">
            <div className="bg-gradient-to-r from-destructive/10 to-destructive/5 border border-destructive/30 rounded-xl p-6 flex gap-4 backdrop-blur-sm">
              <AlertCircle className="w-6 h-6 text-destructive flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-destructive">Error</p>
                <p className="text-sm text-destructive/90 mt-1">{error}</p>
              </div>
            </div>
          </div>
        )}

        {/* Profile Display */}
        {profile && !isLoading && (
          <div className="mb-10 animate-fadeInUp" style={{ animationDelay: '200ms' }}>
            <ProfileCard profile={profile} />
          </div>
        )}

        {/* Recent Searches */}
        {(recentSearches.length > 0 || profile) && (
          <div className="animate-fadeInUp" style={{ animationDelay: '300ms' }}>
            <RecentSearches
              searches={recentSearches}
              onSearch={handleSearch}
              onClear={handleClearRecentSearches}
            />
          </div>
        )}

        {/* Empty State */}
        {!profile && !isLoading && !error && recentSearches.length === 0 && (
          <div className="text-center py-16 animate-fadeInUp">
            <div className="mb-6 inline-flex items-center justify-center w-24 h-24 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 backdrop-blur-sm border border-primary/20">
              <span className="text-5xl">🔍</span>
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-2">Start Your Search</h2>
            <p className="text-muted-foreground font-medium">Enter a Roblox username above to explore detailed player profiles</p>
          </div>
        )}
      </div>
    </main>
  )
}
