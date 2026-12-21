export interface GitHubProfile {
  avatarUrl: string;
  createdAt: string;
  followers: number;
  login: string;
  name: string;
  publicGists: number;
  publicRepos: number;
}

export interface GitHubRepository {
  stargazersCount: number;
}

export interface GitHubSearchResult {
  totalCount: number;
}

export interface SpotifyTrack {
  name: string;
  artists: { name: string }[];
  image?: { url: string; height: number; width: number };
}

export interface WakatimeActivity {
  name: string;
  percent: number;
}

export interface WakatimeStats {
  averageText: string;
  categories: WakatimeActivity[];
  editors: WakatimeActivity[];
  languages: WakatimeActivity[];
}

export interface WakatimeOverview {
  totalSeconds: number;
}

export interface SteamGame {
  appId: number;
  imgIconUrl: string;
  name: string;
  playtimeForever: number;
}

export interface SteamPlayerAchievement {
  achieved: number;
  apiname: string;
  description: string | null;
  icon?: string;
  name: string;
  unlocktime: number;
}

export interface SteamGameSchema {
  availableGameStats: { achievements: { name: string; icon: string }[] };
}

export interface RetroachievementsGame {
  consoleName: string;
  gameId: number;
  imageIcon: string;
  title: string;
}

export interface RetroachievementsAchievement {
  badgeImageUrl: string;
  dateEarned: string;
  description: string;
  title: string;
}

export interface RetroachievementsProgress {
  achievements: RetroachievementsAchievement[];
  numAchievementsTotal: number;
  numAwardedToUser: number;
  userCompletion: string;
}
