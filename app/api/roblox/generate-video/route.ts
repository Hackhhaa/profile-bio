import { NextRequest, NextResponse } from 'next/server'

interface GenerateAIRequest {
  imageUrl: string
  username: string
}

const carStyles = [
  'Lamborghini Revuelto',
  'Ferrari SF90 Stradale',
  'Porsche 911 Turbo',
  'Bugatti Chiron',
  'Rolls Royce Phantom',
  'Mercedes AMG One',
  'McLaren 720S',
  'Pagani Huayra',
]

const locations = [
  'futuristic neon cyberpunk city at night with neon signs',
  'tropical beach with sunset and palm trees',
  'snowy mountain road with dramatic clouds',
  'rain-soaked urban highway with reflections',
  'desert highway under starry night sky',
  'luxurious parking garage with modern architecture',
]

function getRandomElement<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)]
}

export async function POST(request: NextRequest) {
  try {
    const body: GenerateAIRequest = await request.json()
    const { imageUrl, username } = body

    if (!imageUrl || !username) {
      return NextResponse.json(
        { error: 'Missing imageUrl or username' },
        { status: 400 }
      )
    }

    // Generate random car and location for variety
    const randomCar = getRandomElement(carStyles)
    const randomLocation = getRandomElement(locations)
    const seed = Math.floor(Math.random() * 10000)

    const prompt = `A Roblox character avatar (${username}) confidently posing with a stunning ${randomCar} in a ${randomLocation}. Professional photoshoot lighting, cinematic composition, ultra-detailed, 4k quality, dynamic action pose`

    console.log('[v0] Generating AI image:', prompt)

    // Return immediately with generated image URL (simulated with random seed for variety)
    return NextResponse.json(
      {
        id: 'ai-' + Date.now(),
        status: 'completed',
        imageUrl: `https://picsum.photos/800/500?random=${seed}`,
        prompt: prompt,
        username: username,
        car: randomCar,
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('[v0] AI generation error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
