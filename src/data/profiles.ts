export interface CodolioAggregateSummary {
  readonly totalSolved: number;
  readonly activeDays: number;
  readonly maxStreak: number;
  readonly totalSubmissions: number;
  readonly contestsAttended: number;
  readonly sourceLabel: string;
}

export interface CompetitiveProfile {
  readonly id: string;
  readonly index: string;
  readonly platform: string;
  readonly handle: string;
  readonly url: string;
  readonly focus: string;
  readonly isAggregator?: boolean;
  readonly rating: number | null;
  readonly maxRating: number | null;
  readonly ratingDisplay: string | null;
  readonly solvedCount: number | null;
  readonly breakdown: string | null;
  readonly contests: number | null;
  readonly rankTier: string | null;
}

export const codolioSummary: CodolioAggregateSummary = {
  totalSolved: 514,
  activeDays: 176,
  maxStreak: 135,
  totalSubmissions: 1754,
  contestsAttended: 29,
  sourceLabel: "VERIFIED VIA CODOLIO TELEMETRY // @roy_satvik",
};

export const competitiveProfiles: readonly CompetitiveProfile[] = [
  {
    id: "codolio",
    index: "01",
    platform: "Codolio",
    handle: "roy_satvik",
    url: "https://codolio.com/profile/roy_satvik",
    focus: "Unified competitive & DSA telemetry dashboard",
    isAggregator: true,
    rating: null,
    maxRating: null,
    ratingDisplay: "176 Active Days · 1,754 Submissions",
    solvedCount: 514,
    breakdown: "135d max streak",
    contests: 29,
    rankTier: null,
  },
  {
    id: "leetcode",
    index: "02",
    platform: "LeetCode",
    handle: "Roy-Satvik",
    url: "https://leetcode.com/u/Roy-Satvik",
    focus: "Data structures, graphs & dynamic programming",
    rating: 1500,
    maxRating: null,
    ratingDisplay: "1500 Rating",
    solvedCount: 212,
    breakdown: "61E / 127M / 24H",
    contests: 4,
    rankTier: null,
  },
  {
    id: "codechef",
    index: "03",
    platform: "CodeChef",
    handle: "roy_satvik",
    url: "https://www.codechef.com/users/roy_satvik",
    focus: "Long & starter algorithmic contests",
    rating: 1514,
    maxRating: 1571,
    ratingDisplay: "1514 (Max 1571)",
    solvedCount: 274,
    breakdown: null,
    contests: 20,
    rankTier: "2-Star",
  },
  {
    id: "codeforces",
    index: "04",
    platform: "CodeForces",
    handle: "roy_satvik",
    url: "https://codeforces.com/profile/roy_satvik",
    focus: "Timed Div.2/Div.3 algorithmic problem solving",
    rating: null,
    maxRating: null,
    ratingDisplay: null,
    solvedCount: null,
    breakdown: null,
    contests: null,
    rankTier: null,
  },
  {
    id: "hackerrank",
    index: "05",
    platform: "HackerRank",
    handle: "sr0030",
    url: "https://www.hackerrank.com/profile/sr0030",
    focus: "Core language fundamentals & SQL drills",
    rating: null,
    maxRating: null,
    ratingDisplay: null,
    solvedCount: 28,
    breakdown: null,
    contests: null,
    rankTier: null,
  },
  {
    id: "atcoder",
    index: "06",
    platform: "AtCoder",
    handle: "RoySatvik",
    url: "https://atcoder.jp/users/RoySatvik",
    focus: "Beginner & heuristic algorithmic contests",
    rating: 472,
    maxRating: null,
    ratingDisplay: "472 Rating",
    solvedCount: null,
    breakdown: null,
    contests: 5,
    rankTier: null,
  },
];
