'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Loader2, X, Download, Share2, RefreshCw } from 'lucide-react'

interface AIImageGeneratorModalProps {
  profileUrl: string
  username: string
  onClose: () => void
}

export function VideoGeneratorModal({
  profileUrl,
  username,
  onClose,
}: AIImageGeneratorModalProps) {
  const [status, setStatus] = useState<'generating' | 'ready' | 'error'>('generating')
  const [imageUrl, setImageUrl] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [progress, setProgress] = useState(0)
  const [carType, setCarType] = useState<string>('')

  useEffect(() => {
    generateImage()
  }, [])

  const generateImage = async () => {
    try {
      setStatus('generating')
      setProgress(0)
      setError(null)
      setImageUrl(null)

      // Simulate 3-second generation
      const progressInterval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 90) clearInterval(progressInterval)
          return Math.min(prev + Math.random() * 30, 90)
        })
      }, 400)

      const response = await fetch('/api/roblox/generate-video', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageUrl: profileUrl,
          username,
        }),
      })

      clearInterval(progressInterval)
      setProgress(100)

      if (!response.ok) {
        setError('Failed to generate image')
        setStatus('error')
        return
      }

      const data = await response.json()

      if (data.imageUrl) {
        setImageUrl(data.imageUrl)
        setCarType(data.car || 'Custom')
        setStatus('ready')
      } else {
        setError('No image generated')
        setStatus('error')
      }
    } catch (err) {
      console.error('[v0] Generation error:', err)
      setError('Failed to generate AI image')
      setStatus('error')
    }
  }

  const handleDownload = async () => {
    if (!imageUrl) return

    try {
      const response = await fetch(imageUrl)
      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `${username}-ai-car-${Date.now()}.png`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      window.URL.revokeObjectURL(url)
    } catch (err) {
      console.error('[v0] Download error:', err)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-gradient-to-br from-secondary via-secondary/50 to-secondary/30 border-2 border-primary/30 rounded-2xl max-w-2xl w-full shadow-2xl shadow-primary/30 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-primary/20">
          <div>
            <h2 className="text-2xl font-bold text-foreground">AI Showcase</h2>
            <p className="text-sm text-muted-foreground">
              {status === 'generating' ? 'Creating your cinematic moment...' : '@' + username}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-primary/10 rounded-lg transition-colors"
          >
            <X className="w-6 h-6 text-foreground" />
          </button>
        </div>

        {/* Content */}
        <div className="p-8">
          {status === 'generating' && (
            <div className="flex flex-col items-center justify-center gap-6 py-12">
              <div className="relative">
                <Loader2 className="w-16 h-16 text-primary animate-spin" />
                <div className="absolute inset-0 rounded-full border-4 border-primary/20" />
              </div>
              <div className="text-center">
                <p className="text-xl font-bold text-foreground mb-2">
                  Generating AI Scene
                </p>
                <p className="text-muted-foreground mb-6">
                  Creating your avatar with a luxury car...
                </p>
                <div className="w-48 h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <p className="text-sm text-muted-foreground mt-2">{Math.round(progress)}%</p>
              </div>
            </div>
          )}

          {status === 'ready' && imageUrl && (
            <div className="flex flex-col gap-6">
              <div className="relative rounded-xl overflow-hidden">
                <Image
                  src={imageUrl}
                  alt={`${username} with ${carType}`}
                  width={800}
                  height={500}
                  className="w-full h-auto object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
              </div>

              <div className="bg-primary/10 border border-primary/30 rounded-xl p-4">
                <p className="text-sm text-foreground">
                  <span className="font-semibold">Featured:</span> {carType} with {username}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Button
                  onClick={handleDownload}
                  className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-primary-foreground gap-2 font-bold py-6 rounded-xl transition-all duration-300 hover:shadow-xl hover:shadow-primary/40"
                >
                  <Download className="w-5 h-5" />
                  Download
                </Button>
                <Button
                  onClick={generateImage}
                  className="bg-gradient-to-r from-accent to-primary hover:from-accent/90 hover:to-primary/90 text-primary-foreground gap-2 font-bold py-6 rounded-xl transition-all duration-300 hover:shadow-xl hover:shadow-accent/40"
                >
                  <RefreshCw className="w-5 h-5" />
                  Regenerate
                </Button>
              </div>
            </div>
          )}

          {status === 'error' && (
            <div className="flex flex-col items-center justify-center gap-4 py-12">
              <div className="w-16 h-16 rounded-full bg-destructive/20 flex items-center justify-center">
                <span className="text-3xl">⚠️</span>
              </div>
              <p className="text-lg font-semibold text-destructive">{error}</p>
              <Button
                onClick={generateImage}
                className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2 font-bold px-6"
              >
                <RefreshCw className="w-4 h-4" />
                Try Again
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
