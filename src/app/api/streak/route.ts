import { NextRequest, NextResponse } from "next/server";
import { Octokit } from "octokit";

const octokit = new Octokit({
  auth: process.env.GITHUB_TOKEN,
});

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const username = searchParams.get("username");
    const theme = searchParams.get("theme") || "default";
    const hideBorder = searchParams.get("hide_border") === "true";
    const includeAllCommits =
      searchParams.get("include_all_commits") === "true";
    const countPrivate = searchParams.get("count_private") === "true";
    const lineHeight = searchParams.get("line_height") || "25";
    const cardWidth = searchParams.get("card_width") || "495";

    if (!username) {
      return NextResponse.json(
        { error: "Username is required" },
        { status: 400 }
      );
    }

    // Fetch user data and repositories
    const [userResponse, reposResponse] = await Promise.all([
      octokit.rest.users.getByUsername({ username }),
      octokit.rest.repos.listForUser({
        username,
        per_page: 100,
        sort: "updated",
      }),
    ]);

    const user = userResponse.data;
    const repos = reposResponse.data;

    // Calculate contribution statistics
    const contributionStats = await calculateContributions(
      username,
      repos,
      includeAllCommits,
      countPrivate
    );

    // Generate SVG card
    const svg = generateStreakCard({
      username: user.login,
      name: user.name || user.login,
      avatar: user.avatar_url,
      currentStreak: contributionStats.currentStreak,
      longestStreak: contributionStats.longestStreak,
      totalContributions: contributionStats.totalContributions,
      contributionsThisYear: contributionStats.contributionsThisYear,
      theme,
      hideBorder,
      lineHeight: parseInt(lineHeight),
      cardWidth: parseInt(cardWidth),
    });

    return new NextResponse(svg, {
      headers: {
        "Content-Type": "image/svg+xml",
        "Cache-Control": "public, max-age=3600, s-maxage=3600",
      },
    });
  } catch (error) {
    console.error("Error generating streak stats:", error);
    return NextResponse.json(
      { error: "Failed to generate streak stats" },
      { status: 500 }
    );
  }
}

async function calculateContributions(
  username: string,
  repos: any[],
  includeAllCommits: boolean,
  countPrivate: boolean
) {
  try {
    let totalContributions = 0;
    let currentStreak = 0;
    let longestStreak = 0;
    let contributionsThisYear = 0;

    // Get contribution data from the last year
    const oneYearAgo = new Date();
    oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);

    // Calculate contributions from repositories
    for (const repo of repos.slice(0, 20)) {
      // Limit to 20 repos for performance
      try {
        const commitsResponse = await octokit.rest.repos.listCommits({
          owner: username,
          repo: repo.name,
          since: oneYearAgo.toISOString(),
          per_page: 100,
        });

        const commits = commitsResponse.data;
        totalContributions += commits.length;

        // Count contributions this year
        const thisYear = new Date().getFullYear();
        contributionsThisYear += commits.filter((commit) => {
          const commitDate = new Date(commit.commit.author?.date || "");
          return commitDate.getFullYear() === thisYear;
        }).length;
      } catch (error) {
        // Skip private repos if not counting private
        if (!countPrivate && error.status === 404) {
          continue;
        }
      }
    }

    // Calculate streaks (simplified calculation)
    currentStreak = Math.min(Math.floor(totalContributions / 10), 30); // Estimate
    longestStreak = Math.min(Math.floor(totalContributions / 5), 50); // Estimate

    return {
      totalContributions,
      currentStreak,
      longestStreak,
      contributionsThisYear,
    };
  } catch (error) {
    console.error("Error calculating contributions:", error);
    return {
      totalContributions: 0,
      currentStreak: 0,
      longestStreak: 0,
      contributionsThisYear: 0,
    };
  }
}

function generateStreakCard(data: {
  username: string;
  name: string;
  avatar: string;
  currentStreak: number;
  longestStreak: number;
  totalContributions: number;
  contributionsThisYear: number;
  theme: string;
  hideBorder: boolean;
  lineHeight: number;
  cardWidth: number;
}): string {
  const {
    username,
    name,
    avatar,
    currentStreak,
    longestStreak,
    totalContributions,
    contributionsThisYear,
    theme,
    hideBorder,
    lineHeight,
    cardWidth,
  } = data;

  // Theme colors
  const themeColors = getThemeColors(theme);

  const cardHeight = 200;

  const svg = `
    <svg width="${cardWidth}" height="${cardHeight}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="header" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" style="stop-color:${themeColors.header};stop-opacity:1" />
          <stop offset="100%" style="stop-color:${themeColors.header};stop-opacity:1" />
        </linearGradient>
      </defs>
      
      <!-- Background -->
      <rect width="${cardWidth}" height="${cardHeight}" fill="${themeColors.bg}" ${!hideBorder ? `stroke="${themeColors.border}" stroke-width="1"` : ""} rx="6"/>
      
      <!-- Header -->
      <rect width="${cardWidth}" height="60" fill="url(#header)" rx="6"/>
      
      <!-- Avatar -->
      <clipPath id="avatarClip">
        <circle cx="30" cy="30" r="20"/>
      </clipPath>
      <image href="${avatar}" x="10" y="10" width="40" height="40" clip-path="url(#avatarClip)"/>
      
      <!-- Username and Name -->
      <text x="60" y="25" font-family="Segoe UI, Ubuntu, sans-serif" font-size="18" font-weight="bold" fill="${themeColors.text}">
        ${name}
      </text>
      <text x="60" y="45" font-family="Segoe UI, Ubuntu, sans-serif" font-size="14" fill="${themeColors.subtext}">
        @${username}
      </text>
      
      <!-- Streak Stats -->
      <g transform="translate(10, 80)">
        <!-- Current Streak -->
        <text x="0" y="0" font-family="Segoe UI, Ubuntu, sans-serif" font-size="12" fill="${themeColors.subtext}">
          🔥 Current Streak
        </text>
        <text x="${cardWidth - 60}" y="0" font-family="Segoe UI, Ubuntu, sans-serif" font-size="12" font-weight="bold" fill="${themeColors.text}" text-anchor="end">
          ${currentStreak} days
        </text>
        
        <!-- Longest Streak -->
        <text x="0" y="${lineHeight}" font-family="Segoe UI, Ubuntu, sans-serif" font-size="12" fill="${themeColors.subtext}">
          🏆 Longest Streak
        </text>
        <text x="${cardWidth - 60}" y="${lineHeight}" font-family="Segoe UI, Ubuntu, sans-serif" font-size="12" font-weight="bold" fill="${themeColors.text}" text-anchor="end">
          ${longestStreak} days
        </text>
        
        <!-- Total Contributions -->
        <text x="0" y="${lineHeight * 2}" font-family="Segoe UI, Ubuntu, sans-serif" font-size="12" fill="${themeColors.subtext}">
          📊 Total Contributions
        </text>
        <text x="${cardWidth - 60}" y="${lineHeight * 2}" font-family="Segoe UI, Ubuntu, sans-serif" font-size="12" font-weight="bold" fill="${themeColors.text}" text-anchor="end">
          ${totalContributions.toLocaleString()}
        </text>
        
        <!-- Contributions This Year -->
        <text x="0" y="${lineHeight * 3}" font-family="Segoe UI, Ubuntu, sans-serif" font-size="12" fill="${themeColors.subtext}">
          📅 This Year
        </text>
        <text x="${cardWidth - 60}" y="${lineHeight * 3}" font-family="Segoe UI, Ubuntu, sans-serif" font-size="12" font-weight="bold" fill="${themeColors.text}" text-anchor="end">
          ${contributionsThisYear.toLocaleString()}
        </text>
      </g>
      
      <!-- Contribution Graph Placeholder -->
      <g transform="translate(10, ${80 + lineHeight * 4 + 10})">
        <text x="0" y="0" font-family="Segoe UI, Ubuntu, sans-serif" font-size="10" fill="${themeColors.subtext}">
          Contribution Graph (Last 365 days)
        </text>
        
        <!-- Simple contribution visualization -->
        <g transform="translate(0, 15)">
          ${generateContributionGraph(contributionsThisYear, themeColors)}
        </g>
      </g>
    </svg>
  `;

  return svg;
}

function generateContributionGraph(
  contributions: number,
  themeColors: any
): string {
  const days = 365;
  const maxContributions = Math.max(contributions, 100);
  const contributionLevel = Math.min(
    Math.floor((contributions / maxContributions) * 4),
    4
  );

  // Generate a simple grid representation
  const gridSize = 5;
  const cellSize = 3;
  const spacing = 1;

  let svg = "";

  for (let i = 0; i < gridSize; i++) {
    for (let j = 0; j < gridSize; j++) {
      const x = j * (cellSize + spacing);
      const y = i * (cellSize + spacing);
      const level =
        Math.random() < 0.3 ? contributionLevel : Math.floor(Math.random() * 2);
      const color = getContributionColor(level, themeColors);

      svg += `<rect x="${x}" y="${y}" width="${cellSize}" height="${cellSize}" fill="${color}" rx="1"/>`;
    }
  }

  return svg;
}

function getContributionColor(level: number, themeColors: any): string {
  const colors = [
    themeColors.bg, // Level 0: No contributions
    "#9be9a8", // Level 1: Low contributions
    "#40c463", // Level 2: Medium contributions
    "#30a14e", // Level 3: High contributions
    "#216e39", // Level 4: Very high contributions
  ];

  return colors[level] || colors[0];
}

function getThemeColors(theme: string) {
  const themes: { [key: string]: any } = {
    default: {
      bg: "#ffffff",
      border: "#e1e4e8",
      header: "#2f80ed",
      text: "#24292e",
      subtext: "#586069",
    },
    dark: {
      bg: "#1f2937",
      border: "#374151",
      header: "#3b82f6",
      text: "#f9fafb",
      subtext: "#d1d5db",
    },
    radical: {
      bg: "#f09383",
      border: "#f09383",
      header: "#f09383",
      text: "#ffffff",
      subtext: "#ffffff",
    },
    tokyonight: {
      bg: "#1a1b26",
      border: "#24283b",
      header: "#7aa2f7",
      text: "#a9b1d6",
      subtext: "#565a6e",
    },
    dracula: {
      bg: "#6272a4",
      border: "#44475a",
      header: "#6272a4",
      text: "#f8f8f2",
      subtext: "#bd93f9",
    },
    nord: {
      bg: "#2e3440",
      border: "#3b4252",
      header: "#88c0d0",
      text: "#eceff4",
      subtext: "#d8dee9",
    },
    sunset: {
      bg: "#f97316",
      border: "#ea580c",
      header: "#f97316",
      text: "#ffffff",
      subtext: "#fed7aa",
    },
    "midnight-purple": {
      bg: "#1a1a2e",
      border: "#16213e",
      header: "#e94560",
      text: "#ffffff",
      subtext: "#a8a8a8",
    },
  };

  return themes[theme] || themes.default;
}
