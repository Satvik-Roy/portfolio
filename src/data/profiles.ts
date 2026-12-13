export interface CompetitiveProfile {
  readonly id: string;
  readonly index: string;
  readonly platform: string;
  readonly handle: string;
  readonly url: string;
  readonly focus: string;
  readonly isAggregator?: boolean;
  /** Populate only from verified live profile snapshot; leave null otherwise. */
  readonly rating: number | null;
  /** Populate only from verified live profile snapshot; leave null otherwise. */
  readonly maxRating: number | null;
  /** Populate only from verified live profile snapshot; leave null otherwise. */
  readonly solvedCount: number | null;
  /** Populate only from verified live profile snapshot; leave null otherwise. */
  readonly rankTier: string | null;
}

export const competitiveProfiles: readonly CompetitiveProfile[] = [
  {
    id: "codolio",
    index: "01",
    platform: "Codolio",
    handle: "roy_satvik",
    url: "https://codolio.com/profile/roy_satvik",
    focus: "Unified competitive & DSA telemetry dossier",
    isAggregator: true,
    // Leave null until synced with verified profile snapshot; never fabricate stats.
    rating: null,
    maxRating: null,
    solvedCount: null,
    rankTier: null,
  },
  {
    id: "leetcode",
    index: "02",
    platform: "LeetCode",
    handle: "Roy-Satvik",
    url: "https://leetcode.com/u/Roy-Satvik",
    focus: "Data structures, graphs & dynamic programming",
    // Leave null until synced with verified profile snapshot.
    rating: null,
    maxRating: null,
    solvedCount: null,
    rankTier: null,
  },
  {
    id: "codechef",
    index: "03",
    platform: "CodeChef",
    handle: "roy_satvik",
    url: "https://www.codechef.com/users/roy_satvik",
    focus: "Long & starter algorithmic contests",
    // Leave null until synced with verified profile snapshot.
    rating: null,
    maxRating: null,
    solvedCount: null,
    rankTier: null,
  },
  {
    id: "codeforces",
    index: "04",
    platform: "CodeForces",
    handle: "roy_satvik",
    url: "https://codeforces.com/profile/roy_satvik",
    focus: "Timed Div.2/Div.3 algorithmic problem solving",
    // Leave null until synced with verified profile snapshot.
    rating: null,
    maxRating: null,
    solvedCount: null,
    rankTier: null,
  },
  {
    id: "hackerrank",
    index: "05",
    platform: "HackerRank",
    handle: "sr0030",
    url: "https://www.hackerrank.com/profile/sr0030",
    focus: "Core language fundamentals & SQL drills",
    // Leave null until synced with verified profile snapshot.
    rating: null,
    maxRating: null,
    solvedCount: null,
    rankTier: null,
  },
  {
    id: "atcoder",
    index: "06",
    platform: "AtCoder",
    handle: "RoySatvik",
    url: "https://atcoder.jp/users/RoySatvik",
    focus: "Beginner & heuristic algorithmic contests",
    // Leave null until synced with verified profile snapshot.
    rating: null,
    maxRating: null,
    solvedCount: null,
    rankTier: null,
  },
];
