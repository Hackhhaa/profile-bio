'use client'

import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { ExternalLink, Users, UserCheck, UserPlus, Download } from 'lucide-react'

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
  gamesCreated?: number
  groupsCreated?: number
  status?: string
  accountAge?: string
}

interface ProfileCardProps {
  profile: RobloxProfile
}

export function ProfileCard({ profile }: ProfileCardProps) {
  const handleOpenRoblox = () => {
    window.open(`https://www.roblox.com/users/${profile.id}/profile`, '_blank')
  }

  const handleDownloadProfilePicture = () => {
    try {
      const link = document.createElement('a')
      link.href = profile.profileAvatarUrl
      link.download = `${profile.username}_profile.png`
      link.setAttribute('crossorigin', 'anonymous')
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    } catch (error) {
      console.error('[v0] Download error:', error)
      // Fallback: open image in new tab for manual download
      window.open(profile.profileAvatarUrl, '_blank')
    }
  }

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="grid md:grid-cols-2 gap-8 md:gap-10">
        {/* GFX Section - Left Side */}
        <div className="bg-gradient-to-br from-primary/15 via-secondary to-accent/10 border-2 border-primary/30 rounded-2xl overflow-hidden shadow-2xl shadow-primary/20 hover:shadow-primary/40 p-8 flex flex-col items-center justify-center transition-all duration-300 group backdrop-blur-sm">
          <div className="w-full aspect-square relative rounded-2xl overflow-hidden bg-gradient-to-br from-secondary via-secondary to-primary/5 flex items-center justify-center shadow-2xl shadow-black/50 border-2 border-primary/40">
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-white/5 pointer-events-none" />
            <Image
              src={profile.profileAvatarUrl}
              alt={`${profile.displayName}'s Profile Picture`}
              fill
              className="object-cover group-hover:scale-125 transition-transform duration-500"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
          <Button
            onClick={handleDownloadProfilePicture}
            className="w-full mt-8 bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-primary-foreground gap-2 font-bold py-7 text-base rounded-xl transition-all duration-300 hover:shadow-2xl hover:shadow-primary/40 shadow-lg shadow-primary/20"
          >
            <Download className="w-5 h-5" />
            Download GFX
          </Button>
          <p className="text-sm text-muted-foreground mt-6 text-center font-semibold">
            HD Profile Avatar • Export Ready
          </p>
        </div>

        {/* Profile Details - Right Side */}
        <div className="w-full">
          <div className="bg-gradient-to-br from-secondary via-secondary/50 to-secondary/30 border-2 border-primary/30 rounded-2xl overflow-hidden shadow-2xl shadow-primary/20 backdrop-blur-md transition-all duration-300 hover:shadow-primary/40">
            {/* Banner */}
            <div className="h-24 md:h-32 bg-gradient-to-r from-primary/40 via-accent/20 to-primary/30 relative overflow-hidden">
              {profile.profileBannerUrl && (
                <Image
                  src={profile.profileBannerUrl}
                  alt="Profile Banner"
                  fill
                  className="object-cover"
                />
              )}
            </div>

        {/* Profile Content */}
        <div className="px-6 md:px-8 py-6 md:py-8">
          {/* Avatar */}
          <div className="flex flex-col items-center -mt-12 md:-mt-16 mb-6">
            <div className="w-24 md:w-28 h-24 md:h-28 rounded-2xl border-4 border-primary bg-gradient-to-br from-secondary to-secondary/50 overflow-hidden shadow-2xl shadow-primary/30 backdrop-blur-sm">
              <Image
                src={profile.profileAvatarUrl}
                alt={profile.displayName}
                width={96}
                height={96}
                className="w-full h-full object-cover hover:scale-110 transition-transform"
              />
            </div>
          </div>

          {/* User Info */}
          <div className="text-center mb-6">
            <h2 className="text-2xl md:text-3xl font-black text-foreground">{profile.displayName}</h2>
            <p className="text-accent text-base md:text-lg font-bold">@{profile.username}</p>
            {profile.externalAppDisplayName && (
              <p className="text-xs text-muted-foreground mt-1">{profile.externalAppDisplayName}</p>
            )}
          </div>

          {/* Status */}
          {profile.status && (
            <div className="text-center mb-4 p-2 bg-muted rounded text-sm text-muted-foreground">
              {profile.status}
            </div>
          )}

          {/* Description */}
          {profile.description && (
            <p className="text-center text-sm text-muted-foreground mb-4 line-clamp-3">
              {profile.description}
            </p>
          )}

          {/* Stats Grid */}
          <div className="grid grid-cols-3 gap-3 md:gap-4 mb-8">
            <div className="bg-gradient-to-br from-primary/20 to-primary/10 p-4 md:p-5 rounded-xl text-center hover:from-primary/30 hover:to-primary/20 transition-all duration-300 border border-primary/20 hover:border-primary/40 group cursor-default">
              <div className="text-2xl md:text-3xl font-black text-primary group-hover:scale-110 transition-transform duration-300">{profile.friends || 0}</div>
              <div className="text-xs md:text-sm text-muted-foreground flex items-center justify-center gap-2 mt-2 font-semibold">
                <Users className="w-4 h-4" />
                Friends
              </div>
            </div>
            <div className="bg-gradient-to-br from-accent/20 to-accent/10 p-4 md:p-5 rounded-xl text-center hover:from-accent/30 hover:to-accent/20 transition-all duration-300 border border-accent/20 hover:border-accent/40 group cursor-default">
              <div className="text-2xl md:text-3xl font-black text-accent group-hover:scale-110 transition-transform duration-300">{profile.followers || 0}</div>
              <div className="text-xs md:text-sm text-muted-foreground flex items-center justify-center gap-2 mt-2 font-semibold">
                <UserCheck className="w-4 h-4" />
                Followers
              </div>
            </div>
            <div className="bg-gradient-to-br from-primary/20 to-primary/10 p-4 md:p-5 rounded-xl text-center hover:from-primary/30 hover:to-primary/20 transition-all duration-300 border border-primary/20 hover:border-primary/40 group cursor-default">
              <div className="text-2xl md:text-3xl font-black text-primary group-hover:scale-110 transition-transform duration-300">{profile.following || 0}</div>
              <div className="text-xs md:text-sm text-muted-foreground flex items-center justify-center gap-2 mt-2 font-semibold">
                <UserPlus className="w-4 h-4" />
                Following
              </div>
            </div>
          </div>

          {/* Additional Stats */}
          <div className="space-y-2 mb-6 text-sm">
            {profile.accountAge && (
              <div className="flex justify-between text-muted-foreground">
                <span>Account Age:</span>
                <span className="text-foreground font-medium">{profile.accountAge}</span>
              </div>
            )}
            <div className="flex justify-between text-muted-foreground">
              <span>Created:</span>
              <span className="text-foreground font-medium">
                {new Date(profile.created).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>User ID:</span>
              <span className="text-foreground font-medium">{profile.id}</span>
            </div>
            {profile.gamesCreated !== undefined && (
              <div className="flex justify-between text-muted-foreground">
                <span>Games Created:</span>
                <span className="text-foreground font-medium">{profile.gamesCreated}</span>
              </div>
            )}
            {profile.groupsCreated !== undefined && (
              <div className="flex justify-between text-muted-foreground">
                <span>Groups:</span>
                <span className="text-foreground font-medium">{profile.groupsCreated}</span>
              </div>
            )}
          </div>

          {/* Buttons Grid */}
          <div className="grid grid-cols-1 gap-3" style={{ lineHeight: '2' }}>
            <Button
              onClick={handleOpenRoblox}
              className="w-full bg-gradient-to-r from-primary via-primary to-accent hover:from-primary/90 hover:via-primary/90 hover:to-accent/90 text-primary-foreground gap-2 font-bold py-7 text-base rounded-xl transition-all duration-300 hover:shadow-2xl hover:shadow-primary/40 shadow-lg shadow-primary/20"
            >
              <ExternalLink className="w-5 h-5" />
              Open Roblox Profile
            </Button>
          </div>

          {profile.isBanned && (
            <div className="mt-3 p-2 bg-destructive/10 border border-destructive/20 rounded text-center text-xs text-destructive">
              ⚠️ This account is banned
            </div>
          )}
            </div>
          </div>
        </div>
      </div>


    </div>
  )
}
