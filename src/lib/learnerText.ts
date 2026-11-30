export const DEFAULT_LEARNER_NICKNAME = "Eythen";

export function personalizeLearnerText(text: string, nickname: string): string {
  const learnerName = nickname.trim() || DEFAULT_LEARNER_NICKNAME;
  return text.replace(/\bEythen\b/g, learnerName);
}
