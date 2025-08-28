import { NextRequest, NextResponse } from 'next/server'
import { Octokit } from 'octokit'

const octokit = new Octokit({
  auth: process.env.GITHUB_TOKEN,
})

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const username = searchParams.get('username')
    const theme = searchParams.get('theme') || 'default'
    const layout = searchParams.get('layout') || 'default'
    const hideBorder = searchParams.get('hide_border') === 'true'
    const cardWidth = searchParams.get('card_width') || '300'

    if (!username) {
      return NextResponse.json(
        { error: 'Username is required' },
        { status: 400 }
      )
    }

    // Fetch user repositories
    const reposResponse = await octokit.rest.repos.listForUser({
      username,
      per_page: 100,
      sort: 'updated'
    })

    const repos = reposResponse.data

    // Get language data for each repository
    const languagePromises = repos.map(async (repo) => {
      try {
        const languagesResponse = await octokit.rest.repos.listLanguages({
          owner: username,
          repo: repo.name
        })
        return languagesResponse.data
      } catch {
        return {}
      }
    })

    const languagesData = await Promise.all(languagePromises)

    // Aggregate language statistics
    const languageStats: { [key: string]: number } = {}
    
    languagesData.forEach((repoLanguages) => {
      Object.entries(repoLanguages).forEach(([language, bytes]) => {
        if (languageStats[language]) {
          languageStats[language] += bytes
        } else {
          languageStats[language] = bytes
        }
      })
    })

    // Sort languages by bytes and take top 6
    const sortedLanguages = Object.entries(languageStats)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 6)

    // Calculate total bytes for percentage calculation
    const totalBytes = sortedLanguages.reduce((sum, [, bytes]) => sum + bytes, 0)

    // Generate SVG card
    const svg = generateTopLanguagesCard({
      username,
      languages: sortedLanguages.map(([lang, bytes]) => ({
        name: lang,
        bytes,
        percentage: Math.round((bytes / totalBytes) * 100)
      })),
      theme,
      layout,
      hideBorder,
      cardWidth: parseInt(cardWidth)
    })

    return new NextResponse(svg, {
      headers: {
        'Content-Type': 'image/svg+xml',
        'Cache-Control': 'public, max-age=3600, s-maxage=3600',
      },
    })
  } catch (error) {
    console.error('Error generating top languages:', error)
    return NextResponse.json(
      { error: 'Failed to generate top languages' },
      { status: 500 }
    )
  }
}

function generateTopLanguagesCard(data: {
  username: string
  languages: Array<{
    name: string
    bytes: number
    percentage: number
  }>
  theme: string
  layout: string
  hideBorder: boolean
  cardWidth: number
}): string {
  const { username, languages, theme, layout, hideBorder, cardWidth } = data
  
  // Theme colors
  const themeColors = getThemeColors(theme)
  
  const isCompact = layout === 'compact'
  const cardHeight = isCompact ? 120 : 200
  const barHeight = isCompact ? 8 : 12
  const barSpacing = isCompact ? 12 : 16
  
  const svg = `
    <svg width="${cardWidth}" height="${cardHeight}" xmlns="http://www.w3.org/2000/svg">
      <!-- Background -->
      <rect width="${cardWidth}" height="${cardHeight}" fill="${themeColors.bg}" ${!hideBorder ? `stroke="${themeColors.border}" stroke-width="1"` : ''} rx="6"/>
      
      <!-- Header -->
      <text x="10" y="25" font-family="Segoe UI, Ubuntu, sans-serif" font-size="16" font-weight="bold" fill="${themeColors.text}">
        Top Languages
      </text>
      <text x="10" y="45" font-family="Segoe UI, Ubuntu, sans-serif" font-size="12" fill="${themeColors.subtext}">
        @${username}
      </text>
      
      <!-- Language bars -->
      <g transform="translate(10, ${isCompact ? 60 : 70})">
        ${languages.map((lang, index) => {
          const y = index * barSpacing
          const barWidth = (lang.percentage / 100) * (cardWidth - 40)
          const color = getLanguageColor(lang.name)
          
          return `
            <!-- Language bar for ${lang.name} -->
            <rect x="0" y="${y}" width="${barWidth}" height="${barHeight}" fill="${color}" rx="2"/>
            <text x="0" y="${y + barHeight + 12}" font-family="Segoe UI, Ubuntu, sans-serif" font-size="11" fill="${themeColors.text}">
              ${lang.name}
            </text>
            <text x="${cardWidth - 50}" y="${y + barHeight + 12}" font-family="Segoe UI, Ubuntu, sans-serif" font-size="11" font-weight="bold" fill="${themeColors.text}" text-anchor="end">
              ${lang.percentage}%
            </text>
          `
        }).join('')}
      </g>
    </svg>
  `
  
  return svg
}

function getLanguageColor(language: string): string {
  const colors: { [key: string]: string } = {
    'JavaScript': '#f1e05a',
    'TypeScript': '#2b7489',
    'Python': '#3572A5',
    'Java': '#b07219',
    'C++': '#f34b7d',
    'C#': '#178600',
    'PHP': '#4F5D95',
    'Ruby': '#701516',
    'Go': '#00ADD8',
    'Rust': '#dea584',
    'Swift': '#ffac45',
    'Kotlin': '#F18E33',
    'Dart': '#00B4AB',
    'Scala': '#c22d40',
    'HTML': '#e34c26',
    'CSS': '#563d7c',
    'Vue': '#2c3e50',
    'React': '#61dafb',
    'Angular': '#dd0031',
    'Node.js': '#339933',
    'Shell': '#89e051',
    'PowerShell': '#012456',
    'Dockerfile': '#384d54',
    'Makefile': '#427819',
    'Markdown': '#083fa1',
    'YAML': '#cb171e',
    'JSON': '#000000',
    'XML': '#f0a0a0',
    'SQL': '#e38c00',
    'R': '#198ce7',
    'MATLAB': '#e16737',
    'Julia': '#a270ba',
    'Perl': '#0298c3',
    'Lua': '#000080',
    'Haskell': '#5D4F85',
    'Clojure': '#db5855',
    'Elixir': '#6e4a7e',
    'Erlang': '#B83998',
    'F#': '#b845fc',
    'OCaml': '#3be133',
    'Racket': '#3c5caa',
    'Scheme': '#1e4aec',
    'Prolog': '#74283c',
    'Assembly': '#6E4C13',
    'C': '#555555',
    'Objective-C': '#438eff',
    'CoffeeScript': '#244776',
    'LiveScript': '#499886',
    'ClojureScript': '#db5855',
    'PureScript': '#1D222D',
    'Reason': '#dd4b39',
    'Nim': '#ffc200',
    'Crystal': '#000100',
    'V': '#5d87c1',
    'Zig': '#ec915c',
    'Nix': '#7e7aff',
    'Terraform': '#7b42bc',
    'Puppet': '#ffa61a',
    'Chef': '#f09820',
    'Ansible': '#ee0000',
    'Salt': '#000000',
    'Groovy': '#e69f56',
    'Gradle': '#02303a',
    'Maven': '#c71a36',
    'Ant': '#a9157e',
    'Jenkins': '#d33833',
    'Travis': '#3eaaaf',
    'CircleCI': '#343434',
    'GitHub Actions': '#2088ff',
    'GitLab CI': '#fc6d26',
    'Bitbucket Pipelines': '#0052cc',
    'TeamCity': '#000000',
    'Bamboo': '#0052cc',
    'GoCD': '#94399e',
    'Concourse': '#ff6ec7',
    'Spinnaker': '#139bb4',
    'ArgoCD': '#326ce5',
    'Flux': '#0b122a',
    'Helm': '#0f1689',
    'Kubernetes': '#326ce5',
    'Docker': '#2496ed',
    'Podman': '#892ca0',
    'Buildah': '#892ca0',
    'Skopeo': '#892ca0',
    'Kaniko': '#326ce5',
    'Jib': '#326ce5',
    'BuildKit': '#2496ed',
    'Buildah': '#892ca0',
    'Skopeo': '#892ca0',
    'Kaniko': '#326ce5',
    'Jib': '#326ce5',
    'BuildKit': '#2496ed'
  }
  
  return colors[language] || '#586069'
}

function getThemeColors(theme: string) {
  const themes: { [key: string]: any } = {
    default: {
      bg: '#ffffff',
      border: '#e1e4e8',
      text: '#24292e',
      subtext: '#586069'
    },
    dark: {
      bg: '#1f2937',
      border: '#374151',
      text: '#f9fafb',
      subtext: '#d1d5db'
    },
    radical: {
      bg: '#f09383',
      border: '#f09383',
      text: '#ffffff',
      subtext: '#ffffff'
    },
    tokyonight: {
      bg: '#1a1b26',
      border: '#24283b',
      text: '#a9b1d6',
      subtext: '#565a6e'
    },
    dracula: {
      bg: '#6272a4',
      border: '#44475a',
      text: '#f8f8f2',
      subtext: '#bd93f9'
    },
    nord: {
      bg: '#2e3440',
      border: '#3b4252',
      text: '#eceff4',
      subtext: '#d8dee9'
    },
    sunset: {
      bg: '#f97316',
      border: '#ea580c',
      text: '#ffffff',
      subtext: '#fed7aa'
    },
    'midnight-purple': {
      bg: '#1a1a2e',
      border: '#16213e',
      text: '#ffffff',
      subtext: '#a8a8a8'
    }
  }
  
  return themes[theme] || themes.default
}
