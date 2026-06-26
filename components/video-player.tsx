'use client'

import { useState, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Download, Play, Pause, Volume2, VolumeX } from 'lucide-react'

interface VideoPlayerProps {
  videoUrl: string
  username: string
  onClose: () => void
}

export function VideoPlayer({ videoUrl, username, onClose }: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [progress, setProgress] = useState(0)

  const handlePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause()
      } else {
        videoRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  const handleMuteToggle = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted
      setIsMuted(!isMuted)
    }
  }

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      const percent = (videoRef.current.currentTime / videoRef.current.duration) * 100
      setProgress(percent)
    }
  }

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (videoRef.current && videoRef.current.duration && isFinite(videoRef.current.duration)) {
      const rect = e.currentTarget.getBoundingClientRect()
      const percent = (e.clientX - rect.left) / rect.width
      const newTime = percent * videoRef.current.duration
      if (isFinite(newTime)) {
        videoRef.current.currentTime = newTime
      }
    }
  }

  const handleDownload = async () => {
    try {
      const response = await fetch(videoUrl)
      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `${username}_lambo_video.mp4`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      window.URL.revokeObjectURL(url)
    } catch (error) {
      console.error('[v0] Download error:', error)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center z-50 p-4">
      <div className="w-full max-w-2xl animate-fadeInUp">
        <div className="bg-gradient-to-br from-secondary via-secondary/50 to-secondary/30 border-2 border-primary/30 rounded-2xl overflow-hidden shadow-2xl shadow-primary/40">
          {/* Video Container */}
          <div className="relative bg-black/50 aspect-video">
            <video
              ref={videoRef}
              onTimeUpdate={handleTimeUpdate}
              onEnded={() => setIsPlaying(false)}
              onError={(e) => console.error('[v0] Video error:', e)}
              className="w-full h-full object-cover"
              crossOrigin="anonymous"
            >
              <source src={videoUrl} type="video/mp4" />
              Your browser does not support the video tag.
            </video>

            {/* Video Controls Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 group">
              {/* Progress Bar */}
              <div
                className="w-full h-1 bg-white/20 rounded-full cursor-pointer hover:h-2 transition-all mb-4 group"
                onClick={handleProgressClick}
              >
                <div
                  className="h-full bg-gradient-to-r from-primary to-accent rounded-full transition-all"
                  style={{ width: `${progress}%` }}
                />
              </div>

              {/* Controls */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={handlePlayPause}
                    className="text-white hover:bg-primary/20"
                  >
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  </Button>

                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={handleMuteToggle}
                    className="text-white hover:bg-primary/20"
                  >
                    {isMuted ? (
                      <VolumeX className="w-4 h-4" />
                    ) : (
                      <Volume2 className="w-4 h-4" />
                    )}
                  </Button>
                </div>

                <Button
                  size="sm"
                  variant="ghost"
                  onClick={handleDownload}
                  className="text-white hover:bg-primary/20 gap-2"
                >
                  <Download className="w-4 h-4" />
                  Download
                </Button>
              </div>
            </div>

            {/* Play Button Overlay */}
            {!isPlaying && (
              <button
                onClick={handlePlayPause}
                className="absolute inset-0 flex items-center justify-center bg-black/30 hover:bg-black/40 transition-colors"
              >
                <div className="w-16 h-16 rounded-full bg-primary/90 flex items-center justify-center hover:bg-primary transition-colors">
                  <Play className="w-8 h-8 text-white fill-white ml-1" />
                </div>
              </button>
            )}
          </div>

          {/* Video Info */}
          <div className="p-6 border-t border-primary/20">
            <h3 className="text-lg font-bold text-foreground mb-2">
              {username}&apos;s Lambo Cinematic
            </h3>
            <p className="text-sm text-muted-foreground mb-6">
              AI-generated cinematic video featuring your Roblox avatar in a luxury Lamborghini
              adventure
            </p>

            <div className="flex gap-3">
              <Button
                onClick={handleDownload}
                className="flex-1 bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-primary-foreground gap-2 font-bold py-6 rounded-xl"
              >
                <Download className="w-5 h-5" />
                Download Video
              </Button>
              <Button
                onClick={onClose}
                variant="outline"
                className="flex-1 border-2 border-primary/30 hover:border-primary/50 rounded-xl font-bold py-6"
              >
                Close
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
