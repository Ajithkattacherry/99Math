export type ChallengeDifficulty = "easy" | "medium" | "hard";

export const DIFFICULTY_OPTIONS: {
  id: ChallengeDifficulty;
  label: string;
  description: string;
}[] = [
  { id: "easy", label: "Easy", description: "One clear step with a helpful model." },
  { id: "medium", label: "Medium", description: "Connect two facts or follow a short plan." },
  { id: "hard", label: "Hard", description: "Solve a multi-step problem and combine your results." },
];

export function challengeCountForDifficulty(
  mission: { challengeCount: number },
  _difficulty: ChallengeDifficulty,
): number {
  return mission.challengeCount;
}

const fractionSkillsWithRevisedReasoning = new Set([
  "unit-fractions",
  "fraction-number-line",
  "equivalent-fractions",
]);

export function challengeIdPrefixForDifficulty(
  mission: { id: string; skill: string },
  difficulty: ChallengeDifficulty,
): string {
  const reasoningVersion =
    difficulty !== "easy" && fractionSkillsWithRevisedReasoning.has(mission.skill)
      ? "reasoning3"
      : "reasoning2";
  return `${mission.id}-${reasoningVersion}-${difficulty}-`;
}
