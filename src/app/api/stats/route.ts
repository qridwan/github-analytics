import { NextRequest, NextResponse } from 'next/server'
import { Octokit } from 'octokit'

// Initialize Octokit with GitHub token
const octokit = new Octokit({
  auth: process.env.GITHUB_TOKEN,
})

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const username = searchParams.get('username')
    const theme = searchParams.get('theme') || 'default'
    const showIcons = searchParams.get('show_icons') === 'true'
    const hideBorder = searchParams.get('hide_border') === 'true'
    const includeAllCommits = searchParams.get('include_all_commits') === 'true'
    const countPrivate = searchParams.get('count_private') === 'true'
    const lineHeight = searchParams.get('line_height') || '25'
    const cardWidth = searchParams.get('card_width') || '495'

    if (!username) {
      return NextResponse.json(
        { error: 'Username is required' },
        { status: 400 }
      )
    }

    // Fetch user data
    const [userResponse, reposResponse, contributionsResponse] = await Promise.all([
      octokit.rest.users.getByUsername({ username }),
      octokit.rest.repos.listForUser({ 
        username, 
        per_page: 100,
        sort: 'updated'
      }),
      octokit.rest.users.getByUsername({ username })
    ])

    const user = userResponse.data
    const repos = reposResponse.data

    // Calculate statistics
    const totalStars = repos.reduce((acc, repo) => acc + repo.stargazers_count, 0)
    const totalForks = repos.reduce((acc, repo) => acc + repo.forks_count, 0)
    const totalCommits = includeAllCommits ? 
      (await getTotalCommits(username, repos)) : 
      user.public_repos * 10 // Estimate

    // Generate SVG card
    const svg = generateStatsCard({
      username: user.login,
      name: user.name || user.login,
      avatar: user.avatar_url,
      publicRepos: user.public_repos,
      publicGists: user.public_gists,
      followers: user.followers,
      following: user.following,
      totalStars,
      totalForks,
      totalCommits,
      theme,
      showIcons,
      hideBorder,
      lineHeight: parseInt(lineHeight),
      cardWidth: parseInt(cardWidth)
    })

    return new NextResponse(svg, {
      headers: {
        'Content-Type': 'image/svg+xml',
        'Cache-Control': 'public, max-age=3600, s-maxage=3600',
      },
    })
  } catch (error) {
    console.error('Error generating stats:', error)
    return NextResponse.json(
      { error: 'Failed to generate stats' },
      { status: 500 }
    )
  }
}

async function getTotalCommits(username: string, repos: any[]): Promise<number> {
  try {
    let totalCommits = 0
    const commitPromises = repos.slice(0, 10).map(async (repo) => {
      try {
        const commits = await octokit.rest.repos.listCommits({
          owner: username,
          repo: repo.name,
          per_page: 1
        })
        return commits.data.length
      } catch {
        return 0
      }
    })
    
    const commitCounts = await Promise.all(commitPromises)
    totalCommits = commitCounts.reduce((acc, count) => acc + count, 0)
    
    return totalCommits
  } catch {
    return 0
  }
}

function generateStatsCard(data: {
  username: string
  name: string
  avatar: string
  publicRepos: number
  publicGists: number
  followers: number
  following: number
  totalStars: number
  totalForks: number
  totalCommits: number
  theme: string
  showIcons: boolean
  hideBorder: boolean
  lineHeight: number
  cardWidth: number
}): string {
  const { theme, showIcons, hideBorder, lineHeight, cardWidth } = data
  
  // Theme colors
  const themeColors = getThemeColors(theme)
  
  const cardHeight = 195
  const iconSize = 16
  const iconPadding = 8
  
  const svg = `
    <svg width="${cardWidth}" height="${cardHeight}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="header" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" style="stop-color:${themeColors.header};stop-opacity:1" />
          <stop offset="100%" style="stop-color:${themeColors.header};stop-opacity:1" />
        </linearGradient>
      </defs>
      
      <!-- Background -->
      <rect width="${cardWidth}" height="${cardHeight}" fill="${themeColors.bg}" ${!hideBorder ? `stroke="${themeColors.border}" stroke-width="1"` : ''} rx="6"/>
      
      <!-- Header -->
      <rect width="${cardWidth}" height="60" fill="url(#header)" rx="6"/>
      
      <!-- Avatar -->
      <clipPath id="avatarClip">
        <circle cx="30" cy="30" r="20"/>
      </clipPath>
      <image href="${data.avatar}" x="10" y="10" width="40" height="40" clip-path="url(#avatarClip)"/>
      
      <!-- Username and Name -->
      <text x="60" y="25" font-family="Segoe UI, Ubuntu, sans-serif" font-size="18" font-weight="bold" fill="${themeColors.text}">
        ${data.name}
      </text>
      <text x="60" y="45" font-family="Segoe UI, Ubuntu, sans-serif" font-size="14" fill="${themeColors.subtext}">
        @${data.username}
      </text>
      
      <!-- Stats Grid -->
      <g transform="translate(10, 80)">
        <!-- Row 1 -->
        <text x="0" y="0" font-family="Segoe UI, Ubuntu, sans-serif" font-size="12" fill="${themeColors.subtext}">
          ${showIcons ? '📊' : ''} Total Stars
        </text>
        <text x="${cardWidth - 60}" y="0" font-family="Segoe UI, Ubuntu, sans-serif" font-size="12" font-weight="bold" fill="${themeColors.text}" text-anchor="end">
          ${data.totalStars.toLocaleString()}
        </text>
        
        <text x="0" y="${lineHeight}" font-family="Segoe UI, Ubuntu, sans-serif" font-size="12" fill="${themeColors.subtext}">
          ${showIcons ? '🍴' : ''} Total Forks
        </text>
        <text x="${cardWidth - 60}" y="${lineHeight}" font-family="Segoe UI, Ubuntu, sans-serif" font-size="12" font-weight="bold" fill="${themeColors.text}" text-anchor="end">
          ${data.totalForks.toLocaleString()}
        </text>
        
        <!-- Row 2 -->
        <text x="0" y="${lineHeight * 2}" font-family="Segoe UI, Ubuntu, sans-serif" font-size="12" fill="${themeColors.subtext}">
          ${showIcons ? '📁' : ''} Public Repos
        </text>
        <text x="${cardWidth - 60}" y="${lineHeight * 2}" font-family="Segoe UI, Ubuntu, sans-serif" font-size="12" font-weight="bold" fill="${themeColors.text}" text-anchor="end">
          ${data.publicRepos.toLocaleString()}
        </text>
        
        <text x="0" y="${lineHeight * 3}" font-family="Segoe UI, Ubuntu, sans-serif" font-size="12" fill="${themeColors.subtext}">
          ${showIcons ? '📝' : ''} Public Gists
        </text>
        <text x="${cardWidth - 60}" y="${lineHeight * 3}" font-family="Segoe UI, Ubuntu, sans-serif" font-size="12" font-weight="bold" fill="${themeColors.text}" text-anchor="end">
          ${data.publicGists.toLocaleString()}
        </text>
        
        <!-- Row 3 -->
        <text x="0" y="${lineHeight * 4}" font-family="Segoe UI, Ubuntu, sans-serif" font-size="12" fill="${themeColors.subtext}">
          ${showIcons ? '👥' : ''} Followers
        </text>
        <text x="${cardWidth - 60}" y="${lineHeight * 4}" font-family="Segoe UI, Ubuntu, sans-serif" font-size="12" font-weight="bold" fill="${themeColors.text}" text-anchor="end">
          ${data.followers.toLocaleString()}
        </text>
        
        <text x="0" y="${lineHeight * 5}" font-family="Segoe UI, Ubuntu, sans-serif" font-size="12" fill="${themeColors.subtext}">
          ${showIcons ? '👤' : ''} Following
        </text>
        <text x="${cardWidth - 60}" y="${lineHeight * 5}" font-family="Segoe UI, Ubuntu, sans-serif" font-size="12" font-weight="bold" fill="${themeColors.text}" text-anchor="end">
          ${data.following.toLocaleString()}
        </text>
      </g>
    </svg>
  `
  
  return svg
}

function getThemeColors(theme: string) {
  const themes: { [key: string]: any } = {
    default: {
      bg: '#ffffff',
      border: '#e1e4e8',
      header: '#2f80ed',
      text: '#24292e',
      subtext: '#586069'
    },
    dark: {
      bg: '#1f2937',
      border: '#374151',
      header: '#3b82f6',
      text: '#f9fafb',
      subtext: '#d1d5db'
    },
    radical: {
      bg: '#f09383',
      border: '#f09383',
      header: '#f09383',
      text: '#ffffff',
      subtext: '#ffffff'
    },
    tokyonight: {
      bg: '#1a1b26',
      border: '#24283b',
      header: '#7aa2f7',
      text: '#a9b1d6',
      subtext: '#565a6e'
    },
    dracula: {
      bg: '#6272a4',
      border: '#44475a',
      header: '#6272a4',
      text: '#f8f8f2',
      subtext: '#bd93f9'
    },
    nord: {
      bg: '#2e3440',
      border: '#3b4252',
      header: '#88c0d0',
      text: '#eceff4',
      subtext: '#d8dee9'
    },
    sunset: {
      bg: '#f97316',
      border: '#ea580c',
      header: '#f97316',
      text: '#ffffff',
      subtext: '#fed7aa'
    },
    'midnight-purple': {
      bg: '#1a1a2e',
      border: '#16213e',
      header: '#e94560',
      text: '#ffffff',
      subtext: '#a8a8a8'
    }
  }
  
  return themes[theme] || themes.default
}
