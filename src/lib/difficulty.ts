export type ChallengeDifficulty = "easy" | "medium" | "hard";

export const DIFFICULTY_OPTIONS: {
  id: ChallengeDifficulty;
  label: string;
  description: string;
}[] = [
  { id: "easy", label: "Beginner", description: "Start here with clear, one-step problems." },
  { id: "medium", label: "Champion", description: "Connect what you know and follow a short plan." },
  { id: "hard", label: "Legend", description: "Combine steps and solve a bigger challenge." },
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
