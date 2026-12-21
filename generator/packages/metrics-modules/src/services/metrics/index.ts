import ky, { HTTPError } from "ky";
import type {
  GitHubProfile,
  GitHubRepository,
  GitHubSearchResult,
  RetroachievementsGame,
  RetroachievementsProgress,
  SpotifyTrack,
  SteamGame,
  SteamGameSchema,
  SteamPlayerAchievement,
  WakatimeOverview,
  WakatimeStats,
} from "./interfaces";

const metricsApiClient = ky.create({
  headers: { Accept: "application/json" },
});

function request(path: string) {
  const baseUrl = process.env.METRICS_API_URL;
  if (!baseUrl) {
    throw new Error("METRICS_API_URL environment variable is not set");
  }

  return metricsApiClient.get(`${baseUrl.replace(/\/+$/, "")}${path}`);
}

function get<T>(path: string): Promise<T> {
  return request(path).json<T>();
}

async function getIfAvailable<T>(path: string): Promise<T | undefined> {
  try {
    return await get<T>(path);
  } catch (error) {
    if (!(error instanceof HTTPError)) throw error;
    return undefined;
  }
}

export const metricsApi = {
  githubProfile: () => get<GitHubProfile>("/github/profile"),
  githubRepositories: () => get<GitHubRepository[]>("/github/repositories"),
  githubIssues: (status: "open" | "closed") =>
    get<GitHubSearchResult>(`/github/issues?status=${status}`),
  githubPullRequests: (status: "open" | "merged") =>
    get<GitHubSearchResult>(`/github/pull-requests?status=${status}`),
  spotifyRecentlyPlayed: () =>
    getIfAvailable<SpotifyTrack[]>("/spotify/recently-played"),
  wakatimeStats: () => getIfAvailable<WakatimeStats>("/wakatime/stats"),
  wakatimeOverview: () => getIfAvailable<WakatimeOverview>("/wakatime/overview"),
  steamGames: () => get<SteamGame[]>("/steam/games"),
  steamGameAchievements: (appId: number) =>
    get<SteamPlayerAchievement[]>(`/steam/games/${appId}/achievements`),
  steamGameSchema: (appId: number) =>
    get<SteamGameSchema>(`/steam/games/${appId}/schema`),
  retroachievementsLastPlayed: async () => {
    const response = await request("/retroachievements/games/last-played");
    if (response.status === 204) return undefined;
    return response.json<RetroachievementsGame>();
  },
  retroachievementsProgress: (gameId: number) =>
    get<RetroachievementsProgress>(`/retroachievements/games/${gameId}/progress`),
};
