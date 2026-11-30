/** Kept only to migrate and personalize stories written before hero names were optional. */
export const LEGACY_DEFAULT_LEARNER_NICKNAME = "Eythen";

export function personalizeLearnerText(text: string, nickname: string): string {
  const learnerName = nickname.trim();
  if (learnerName) {
    return text.replace(/\bEythen\b/g, learnerName);
  }

  return text.replace(/\bEythen\b/g, (_match, offset: number) => {
    const previousText = text.slice(0, offset).trimEnd();
    return previousText.length === 0 || /[.!?]$/.test(previousText)
      ? "The hero"
      : "the hero";
  });
}
