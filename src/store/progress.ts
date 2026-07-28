import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { RoleId } from "@/data/roles";
import type { VoteOption } from "@/data/votes";
import { LOOP_STEPS } from "@/data/loop";

type VoteRecord = {
  choice: VoteOption;
  matchedHistory: boolean;
  completedAt: string;
};

type ScenarioRecord = {
  choiceId: string;
  correct: boolean;
  completedAt: string;
};

type LoopRecord = {
  choiceId: string;
  accurate: boolean;
  completedAt: string;
};

type ProgressState = {
  onboarded: boolean;
  displayName: string;
  completedVotes: Record<string, VoteRecord>;
  completedScenarios: Record<string, ScenarioRecord>;
  completedTools: string[];
  completedCases: string[];
  completedLoopSteps: Record<string, LoopRecord>;
  unlockedRoles: RoleId[];
  setOnboarded: (name: string) => void;
  recordVote: (voteId: string, choice: VoteOption, historicalPassed: boolean) => void;
  recordScenario: (scenarioId: string, choiceId: string, correct: boolean) => void;
  recordLoopStep: (stepId: string, choiceId: string, accurate: boolean) => void;
  completeTool: (toolId: string) => void;
  completeCase: (caseId: string) => void;
  recomputeUnlocks: () => void;
  reset: () => void;
};

const initialUnlocks: RoleId[] = ["citizen"];

function computeUnlocks(state: {
  completedVotes: Record<string, VoteRecord>;
  completedScenarios: Record<string, ScenarioRecord>;
  completedTools: string[];
  completedCases: string[];
  completedLoopSteps: Record<string, LoopRecord>;
}): RoleId[] {
  const unlocked: RoleId[] = ["citizen"];
  const voteCount = Object.keys(state.completedVotes).length;
  const toolCount = state.completedTools.length;
  const scenarioCount = Object.keys(state.completedScenarios).length;
  const caseCount = state.completedCases.length;
  const loopCount = Object.keys(state.completedLoopSteps).length;
  const systemStudied = state.completedTools.includes("system-map");
  const loopDone = loopCount >= LOOP_STEPS.length;

  // Parliament: institutions map + 1 subject vote OR 2 loop steps involving parliament/citizen
  if ((systemStudied && voteCount >= 1) || (voteCount >= 2 && toolCount >= 1) || loopCount >= 2) {
    unlocked.push("parliament");
  }
  if (
    unlocked.includes("parliament") &&
    (scenarioCount >= 1 || loopCount >= 3) &&
    (caseCount >= 1 || systemStudied)
  ) {
    unlocked.push("judge");
  }
  if (
    unlocked.includes("judge") &&
    (scenarioCount >= 2 || loopCount >= 5) &&
    (caseCount >= 1 || systemStudied)
  ) {
    unlocked.push("federal-council");
  }
  if (
    unlocked.includes("federal-council") &&
    (loopDone || (scenarioCount >= 4 && voteCount >= 2 && toolCount >= 2))
  ) {
    unlocked.push("president");
  }

  return unlocked;
}

function withUnlocks<T extends Record<string, unknown>>(
  partial: T & {
    completedVotes?: Record<string, VoteRecord>;
    completedScenarios?: Record<string, ScenarioRecord>;
    completedTools?: string[];
    completedCases?: string[];
    completedLoopSteps?: Record<string, LoopRecord>;
  },
  s: ProgressState,
): T & { unlockedRoles: RoleId[] } {
  const snapshot = {
    completedVotes: partial.completedVotes ?? s.completedVotes,
    completedScenarios: partial.completedScenarios ?? s.completedScenarios,
    completedTools: partial.completedTools ?? s.completedTools,
    completedCases: partial.completedCases ?? s.completedCases,
    completedLoopSteps: partial.completedLoopSteps ?? s.completedLoopSteps,
  };
  return { ...partial, unlockedRoles: computeUnlocks(snapshot) };
}

export const useProgress = create<ProgressState>()(
  persist(
    (set, get) => ({
      onboarded: false,
      displayName: "",
      completedVotes: {},
      completedScenarios: {},
      completedTools: [],
      completedCases: [],
      completedLoopSteps: {},
      unlockedRoles: initialUnlocks,

      setOnboarded: (name) => {
        set({
          onboarded: true,
          displayName: name.trim() || "Citizen",
          unlockedRoles: ["citizen"],
        });
      },

      recordVote: (voteId, choice, historicalPassed) => {
        const matchedHistory =
          (choice === "yes" && historicalPassed) ||
          (choice === "no" && !historicalPassed);
        set((s) =>
          withUnlocks(
            {
              completedVotes: {
                ...s.completedVotes,
                [voteId]: {
                  choice,
                  matchedHistory,
                  completedAt: new Date().toISOString(),
                },
              },
            },
            s,
          ),
        );
      },

      recordScenario: (scenarioId, choiceId, correct) => {
        set((s) =>
          withUnlocks(
            {
              completedScenarios: {
                ...s.completedScenarios,
                [scenarioId]: {
                  choiceId,
                  correct,
                  completedAt: new Date().toISOString(),
                },
              },
            },
            s,
          ),
        );
      },

      recordLoopStep: (stepId, choiceId, accurate) => {
        set((s) =>
          withUnlocks(
            {
              completedLoopSteps: {
                ...s.completedLoopSteps,
                [stepId]: {
                  choiceId,
                  accurate,
                  completedAt: new Date().toISOString(),
                },
              },
            },
            s,
          ),
        );
      },

      completeTool: (toolId) => {
        set((s) => {
          if (s.completedTools.includes(toolId)) return s;
          return withUnlocks(
            { completedTools: [...s.completedTools, toolId] },
            s,
          );
        });
      },

      completeCase: (caseId) => {
        set((s) => {
          if (s.completedCases.includes(caseId)) return s;
          return withUnlocks(
            { completedCases: [...s.completedCases, caseId] },
            s,
          );
        });
      },

      recomputeUnlocks: () => {
        const s = get();
        set({ unlockedRoles: computeUnlocks(s) });
      },

      reset: () => {
        set({
          onboarded: false,
          displayName: "",
          completedVotes: {},
          completedScenarios: {},
          completedTools: [],
          completedCases: [],
          completedLoopSteps: {},
          unlockedRoles: initialUnlocks,
        });
      },
    }),
    { name: "souverain-progress-v2" },
  ),
);

export function progressPercent(state: {
  completedVotes: Record<string, VoteRecord>;
  completedScenarios: Record<string, ScenarioRecord>;
  completedTools: string[];
  completedCases: string[];
  completedLoopSteps: Record<string, LoopRecord>;
  unlockedRoles: RoleId[];
}): number {
  const votes = Math.min(Object.keys(state.completedVotes).length, 6) / 6;
  const scenarios =
    Math.min(Object.keys(state.completedScenarios).length, 6) / 6;
  const tools = Math.min(state.completedTools.length, 5) / 5;
  const cases = Math.min(state.completedCases.length, 6) / 6;
  const loop = Math.min(Object.keys(state.completedLoopSteps).length, LOOP_STEPS.length) /
    LOOP_STEPS.length;
  const roles = Math.max(state.unlockedRoles.length, 1) / 5;
  return Math.round(((votes + scenarios + tools + cases + loop + roles) / 6) * 100);
}
