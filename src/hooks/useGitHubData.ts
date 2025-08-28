import { useState, useEffect, useCallback } from "react";
import { useSession, signOut } from "next-auth/react";
import { Octokit } from "octokit";

export interface GitHubUser {
  login: string;
  id: number;
  avatar_url: string;
  name: string;
  bio: string;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
  updated_at: string;
  location?: string;
  company?: string;
  blog?: string;
  twitter_username?: string;
}

export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  description: string;
  language: string;
  stargazers_count: number;
  forks_count: number;
  size: number;
  created_at: string;
  updated_at: string;
  pushed_at: string;
  private: boolean;
  fork: boolean;
  archived: boolean;
  topics: string[];
}

export interface GitHubContribution {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface GitHubStats {
  totalStars: number;
  totalForks: number;
  totalRepos: number;
  totalCommits: number;
  averageStarsPerRepo: number;
  topLanguages: { [key: string]: number };
  contributionStreak: number;
  longestStreak: number;
  currentStreak: number;
}

export interface GitHubAnalytics {
  user: GitHubUser;
  repos: GitHubRepo[];
  contributions: GitHubContribution[];
  stats: GitHubStats;
  lastUpdated: Date;
}

export function useGitHubData() {
  const { data: session, status } = useSession();
  const [analytics, setAnalytics] = useState<GitHubAnalytics | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const octokit = session?.accessToken
    ? new Octokit({ auth: session.accessToken })
    : null;

  const fetchUserData = useCallback(
    async (username: string) => {
      if (!octokit) return null;

      try {
        const [userResponse, reposResponse] = await Promise.all([
          octokit.rest.users.getByUsername({ username }),
          octokit.rest.repos.listForUser({
            username,
            per_page: 100,
            sort: "updated",
          }),
        ]);

        return {
          user: userResponse.data,
          repos: reposResponse.data,
        };
      } catch (err) {
        console.error("Error fetching user data:", err);
        throw new Error("Failed to fetch user data");
      }
    },
    [octokit]
  );

  const fetchContributions = useCallback(
    async (username: string) => {
      if (!octokit) return [];

      try {
        // Note: GitHub GraphQL API would be better for contributions
        // This is a simplified approach using the REST API
        const response = await octokit.rest.activity.listPublicEventsForUser({
          username,
          per_page: 100,
        });

        // Process events to create contribution data
        const contributions: GitHubContribution[] = [];
        const eventDates = new Map<string, number>();

        response.data.forEach((event) => {
          const date = event.created_at.split("T")[0];
          eventDates.set(date, (eventDates.get(date) || 0) + 1);
        });

        // Create contribution data for the last year
        const today = new Date();
        for (let i = 365; i >= 0; i--) {
          const date = new Date(today);
          date.setDate(date.getDate() - i);
          const dateStr = date.toISOString().split("T")[0];
          const count = eventDates.get(dateStr) || 0;

          let level: 0 | 1 | 2 | 3 | 4 = 0;
          if (count > 0) level = 1;
          if (count > 3) level = 2;
          if (count > 6) level = 3;
          if (count > 9) level = 4;

          contributions.push({
            date: dateStr,
            count,
            level,
          });
        }

        return contributions;
      } catch (err) {
        console.error("Error fetching contributions:", err);
        return [];
      }
    },
    [octokit]
  );

  const calculateStats = useCallback(
    (
      user: GitHubUser,
      repos: GitHubRepo[],
      contributions: GitHubContribution[]
    ) => {
      const totalStars = repos.reduce(
        (sum, repo) => sum + repo.stargazers_count,
        0
      );
      const totalForks = repos.reduce((sum, repo) => sum + repo.forks_count, 0);
      const totalRepos = repos.length;
      const totalCommits = contributions.reduce(
        (sum, contrib) => sum + contrib.count,
        0
      );
      const averageStarsPerRepo = totalRepos > 0 ? totalStars / totalRepos : 0;

      // Calculate top languages
      const languages: { [key: string]: number } = {};
      repos.forEach((repo) => {
        if (repo.language) {
          languages[repo.language] = (languages[repo.language] || 0) + 1;
        }
      });

      // Calculate streaks
      let currentStreak = 0;
      let longestStreak = 0;
      let tempStreak = 0;

      for (let i = contributions.length - 1; i >= 0; i--) {
        if (contributions[i].count > 0) {
          tempStreak++;
          if (i === contributions.length - 1) {
            currentStreak = tempStreak;
          }
          longestStreak = Math.max(longestStreak, tempStreak);
        } else {
          tempStreak = 0;
        }
      }

      return {
        totalStars,
        totalForks,
        totalRepos,
        totalCommits,
        averageStarsPerRepo,
        topLanguages: languages,
        contributionStreak: currentStreak,
        longestStreak,
        currentStreak,
      };
    },
    []
  );

  const fetchAnalytics = useCallback(
    async (username: string) => {
      if (!octokit) {
        setError("Not authenticated");
        return;
      }

      setLoading(true);
      setError(null);

      try {
        const [userData, contributions] = await Promise.all([
          fetchUserData(username),
          fetchContributions(username),
        ]);

        if (!userData) {
          throw new Error("Failed to fetch user data");
        }

        const stats = calculateStats(
          userData.user,
          userData.repos,
          contributions
        );

        const analyticsData: GitHubAnalytics = {
          user: userData.user,
          repos: userData.repos,
          contributions,
          stats,
          lastUpdated: new Date(),
        };

        setAnalytics(analyticsData);
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
      } finally {
        setLoading(false);
      }
    },
    [octokit, fetchUserData, fetchContributions, calculateStats]
  );

  const refreshAnalytics = useCallback(() => {
    if (analytics?.user?.login) {
      fetchAnalytics(analytics.user.login);
    }
  }, [analytics?.user?.login, fetchAnalytics]);

  const logout = useCallback(() => {
    signOut({ callbackUrl: "/" });
  }, []);

  // Auto-fetch analytics when session changes
  useEffect(() => {
    if (session?.username && status === "authenticated") {
      fetchAnalytics(session.username);
    }
  }, [session?.username, status, fetchAnalytics]);

  return {
    session,
    status,
    analytics,
    loading,
    error,
    fetchAnalytics,
    refreshAnalytics,
    logout,
    isAuthenticated: status === "authenticated",
  };
}
