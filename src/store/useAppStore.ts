import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Tier = "Beginner" | "Bronze" | "Silver" | "Gold" | "Diamond";

export interface Task {
  id: string;
  title: string;
  description: string;
  icon: string;
  baseReward: number;
  completed: boolean;
  submittedLink?: string;
  pending: boolean;
}

export interface BaseUser {
  wallet: string;
  displayName: string;
}

export interface LeaderboardEntry {
  rank: number;
  wallet: string;
  points: number;
  tier: Tier;
}

interface AppState {
  isLoggedIn: boolean;
  baseUser: BaseUser | null;
  wallet: string;
  points: number;
  tier: Tier;
  lastClaimTime: number | null;
  autoClaimActive: boolean;
  autoClaimExpiry: number | null;
  referralCount: number;
  referralCode: string;
  tasks: Task[];
  leaderboard: LeaderboardEntry[];
  seasonEnd: number;
  baseBalance: number;
  baseNetwork: string;

  loginWithBase: (user: BaseUser) => void;
  logout: () => void;
  claimPoints: () => boolean;
  boostClaim: () => boolean;
  upgradeTier: (tier: Tier) => void;
  activateAutoClaim: () => void;
  submitTask: (taskId: string, link: string) => void;
  getClaimCooldownRemaining: () => number;
  getTierMultiplier: () => number;
  getNextTier: () => { tier: Tier; pointsRequired: number } | null;
  getProgress: () => number;
}

const TIER_ORDER: Tier[] = ["Beginner", "Bronze", "Silver", "Gold", "Diamond"];
const TIER_THRESHOLDS: Record<Tier, number> = {
  Beginner: 0,
  Bronze: 500,
  Silver: 1000,
  Gold: 2000,
  Diamond: 10000,
};
const TIER_MULTIPLIERS: Record<Tier, number> = {
  Beginner: 1,
  Bronze: 1.2,
  Silver: 1.5,
  Gold: 2,
  Diamond: 3,
};

const CLAIM_COOLDOWN = 6 * 60 * 60 * 1000; // 6 hours
const BASE_CLAIM = 2;
const BASE_TASK_REWARD = 5;

const DEFAULT_TASKS: Task[] = [
  {
    id: "1",
    title: "Follow @BaseDrop on X",
    description: "Follow our official X page",
    icon: "twitter",
    baseReward: 5,
    completed: false,
    pending: false,
  },
  {
    id: "2",
    title: "Like the pinned post",
    description: "Like our latest announcement post",
    icon: "heart",
    baseReward: 5,
    completed: false,
    pending: false,
  },
  {
    id: "3",
    title: "Comment on the post",
    description: "Leave a thoughtful comment",
    icon: "message",
    baseReward: 5,
    completed: false,
    pending: false,
  },
  {
    id: "4",
    title: "Retweet the announcement",
    description: "Retweet to spread the word",
    icon: "repeat",
    baseReward: 5,
    completed: false,
    pending: false,
  },
];

const MOCK_LEADERBOARD: LeaderboardEntry[] = [
  { rank: 1, wallet: "0x1a2B...9f4E", points: 15420, tier: "Diamond" },
  { rank: 2, wallet: "0x3c4D...8e2A", points: 12350, tier: "Diamond" },
  { rank: 3, wallet: "0x5e6F...7d1B", points: 9870, tier: "Gold" },
  { rank: 4, wallet: "0x7g8H...6c0D", points: 7230, tier: "Gold" },
  { rank: 5, wallet: "0x9i0J...5b9C", points: 5100, tier: "Silver" },
  { rank: 6, wallet: "0xAb1K...4a8E", points: 3450, tier: "Silver" },
  { rank: 7, wallet: "0xCd2L...3z7F", points: 2100, tier: "Bronze" },
  { rank: 8, wallet: "0xEf3M...2y6G", points: 1500, tier: "Bronze" },
  { rank: 9, wallet: "0xGh4N...1x5H", points: 890, tier: "Beginner" },
  { rank: 10, wallet: "0xIj5O...0w4I", points: 420, tier: "Beginner" },
];

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      isLoggedIn: false,
      baseUser: null,
      wallet: "",
      points: 0,
      tier: "Beginner" as Tier,
      lastClaimTime: null,
      autoClaimActive: false,
      autoClaimExpiry: null,
      referralCount: 0,
      referralCode: "",
      tasks: DEFAULT_TASKS,
      leaderboard: MOCK_LEADERBOARD,
      seasonEnd: Date.now() + 14 * 24 * 60 * 60 * 1000,
      baseBalance: 0.0,
      baseNetwork: "Base Mainnet",

      loginWithBase: (user: BaseUser) => {
        set({
          isLoggedIn: true,
          baseUser: user,
          wallet: user.wallet,
          points: 145,
          referralCount: 3,
          referralCode: `BD-${user.displayName.toUpperCase().slice(0, 6)}`,
          baseBalance: 0.0247,
        });
      },

      logout: () => {
        set({
          isLoggedIn: false,
          baseUser: null,
          wallet: "",
          points: 0,
          tier: "Beginner" as Tier,
          lastClaimTime: null,
          autoClaimActive: false,
          autoClaimExpiry: null,
          referralCount: 0,
          referralCode: "",
          tasks: DEFAULT_TASKS,
          baseBalance: 0,
        });
      },

      claimPoints: () => {
        const state = get();
        if (state.autoClaimActive) return false;
        const now = Date.now();
        if (state.lastClaimTime && now - state.lastClaimTime < CLAIM_COOLDOWN)
          return false;
        const reward = BASE_CLAIM * TIER_MULTIPLIERS[state.tier];
        set({ points: state.points + reward, lastClaimTime: now });
        return true;
      },

      boostClaim: () => {
        const state = get();
        const reward = BASE_CLAIM * TIER_MULTIPLIERS[state.tier];
        set({ points: state.points + reward, lastClaimTime: Date.now() });
        return true;
      },

      upgradeTier: (tier: Tier) => {
        set({ tier });
      },

      activateAutoClaim: () => {
        const expiry = Date.now() + 30 * 24 * 60 * 60 * 1000;
        set({ autoClaimActive: true, autoClaimExpiry: expiry });
      },

      submitTask: (taskId: string, link: string) => {
        const state = get();
        const reward = BASE_TASK_REWARD * TIER_MULTIPLIERS[state.tier];
        set({
          tasks: state.tasks.map((t) =>
            t.id === taskId
              ? { ...t, completed: true, submittedLink: link, pending: false }
              : t,
          ),
          points: state.points + reward,
        });
      },

      getClaimCooldownRemaining: () => {
        const state = get();
        if (!state.lastClaimTime) return 0;
        const elapsed = Date.now() - state.lastClaimTime;
        return Math.max(0, CLAIM_COOLDOWN - elapsed);
      },

      getTierMultiplier: () => TIER_MULTIPLIERS[get().tier],

      getNextTier: () => {
        const state = get();
        const idx = TIER_ORDER.indexOf(state.tier);
        if (idx >= TIER_ORDER.length - 1) return null;
        const next = TIER_ORDER[idx + 1];
        return { tier: next, pointsRequired: TIER_THRESHOLDS[next] };
      },

      getProgress: () => {
        const state = get();
        const idx = TIER_ORDER.indexOf(state.tier);
        if (idx >= TIER_ORDER.length - 1) return 100;
        const current = TIER_THRESHOLDS[state.tier];
        const next = TIER_THRESHOLDS[TIER_ORDER[idx + 1]];
        return Math.min(
          100,
          ((state.points - current) / (next - current)) * 100,
        );
      },
    }),
    { name: "basedrop-store" },
  ),
);

export { TIER_THRESHOLDS, TIER_MULTIPLIERS, TIER_ORDER };
