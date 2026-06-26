import { NextRequest, NextResponse } from 'next/server'

interface RobloxUserResponse {
  id: number
  name: string
  displayName: string
  description: string
  created: string
  isBanned: boolean
  externalAppDisplayName: string | null
  hasVerifiedBadge: boolean
}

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

function calculateAccountAge(createdDate: string): string {
  try {
    const created = new Date(createdDate)
    if (isNaN(created.getTime())) return 'Unknown'
    
    const now = new Date()
    const diffTime = Math.abs(now.getTime() - created.getTime())
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24))

    if (diffDays === 0) return 'Today'
    if (diffDays === 1) return '1 day'

    const years = Math.floor(diffDays / 365)
    const months = Math.floor((diffDays % 365) / 30)
    const days = diffDays % 30

    let ageStr = ''
    if (years > 0) ageStr += `${years} year${years > 1 ? 's' : ''}`
    if (months > 0) ageStr += (ageStr ? ', ' : '') + `${months} month${months > 1 ? 's' : ''}`
    if (days > 0 && years === 0) ageStr += (ageStr ? ', ' : '') + `${days} day${days > 1 ? 's' : ''}`

    return ageStr || `${diffDays} days`
  } catch (error) {
    return 'Unknown'
  }
}

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const username = searchParams.get('username')

    if (!username) {
      return NextResponse.json(
        { error: 'Username parameter is required' },
        { status: 400 }
      )
    }

    // Step 1: Get user info by username
    const userResponse = await fetch(
      `https://users.roblox.com/v1/usernames/users`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          usernames: [username],
          excludeBannedUsers: false,
        }),
      }
    )

    if (!userResponse.ok) {
      return NextResponse.json(
        { error: 'Failed to fetch user data' },
        { status: userResponse.status }
      )
    }

    const userResponseData = await userResponse.json()
    const userDataList: RobloxUserResponse[] = userResponseData.data || userResponseData

    if (!userDataList || userDataList.length === 0) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      )
    }

    const userData = userDataList[0]
    if (!userData || !userData.id) {
      console.error('[v0] Invalid userData structure:', userData)
      return NextResponse.json(
        { error: 'Invalid user data received' },
        { status: 500 }
      )
    }
    const userId = userData.id

    // Step 1.5: Get user details for created date
    let createdDate = userData.created || new Date().toISOString()
    try {
      const userDetailsResponse = await fetch(
        `https://users.roblox.com/v1/users/${userId}`
      )
      if (userDetailsResponse.ok) {
        const userDetails = await userDetailsResponse.json()
        if (userDetails.created) {
          createdDate = userDetails.created
        }
      }
    } catch (error) {
      console.error('Error fetching user details:', error)
    }

    // Step 2: Get avatar data
    const avatarResponse = await fetch(
      `https://thumbnails.roblox.com/v1/users/avatar?userIds=${userId}&size=420x420&format=Png&isCircular=false`
    )
    const avatarData = await avatarResponse.json()
    const profileAvatarUrl =
      avatarData.data?.[0]?.imageUrl ||
      `https://www.roblox.com/headshot-thumbnail/image?userId=${userId}&width=420&height=420&format=png`

    // Step 3: Get banner data
    const bannerResponse = await fetch(
      `https://thumbnails.roblox.com/v1/users/avatar-bust?userIds=${userId}&size=420x420&format=Png&isCircular=false`
    )
    const bannerData = await bannerResponse.json()
    const profileBannerUrl = bannerData.data?.[0]?.imageUrl || ''

    // Step 4: Get friend/follower data
    let friends = 0
    let followers = 0
    let following = 0

    try {
      const friendsResponse = await fetch(
        `https://friends.roblox.com/v1/users/${userId}/friends/count`
      )
      if (friendsResponse.ok) {
        const friendsData = await friendsResponse.json()
        friends = friendsData.count || 0
      }

      const followersResponse = await fetch(
        `https://friends.roblox.com/v1/users/${userId}/followers/count`
      )
      if (followersResponse.ok) {
        const followersData = await followersResponse.json()
        followers = followersData.count || 0
      }

      const followingResponse = await fetch(
        `https://friends.roblox.com/v1/users/${userId}/followings/count`
      )
      if (followingResponse.ok) {
        const followingData = await followingResponse.json()
        following = followingData.count || 0
      }
    } catch (error) {
      console.error('Error fetching social stats:', error)
    }

    const accountAge = calculateAccountAge(createdDate)

    const profile: RobloxProfile = {
      id: userData.id,
      username: userData.name,
      displayName: userData.displayName,
      description: userData.description,
      created: createdDate,
      isBanned: userData.isBanned,
      externalAppDisplayName: userData.externalAppDisplayName,
      hasVerifiedBadge: userData.hasVerifiedBadge,
      profileAvatarUrl,
      profileBannerUrl,
      friends,
      followers,
      following,
      accountAge,
    }

    return NextResponse.json(profile)
  } catch (error) {
    console.error('API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
