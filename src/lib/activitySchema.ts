import type { ActivityTemplateId, Difficulty, Grade } from "../data/topics";
import type { Topic } from "../data/topics";

export const SUPPORTED_ACTIVITY_TEMPLATES: readonly ActivityTemplateId[] = [
  "array",
  "number-line",
  "shape-sort",
  "measurement",
  "numeric-entry",
  "fraction",
];

export interface Lesson {
  intro: string;
  hints: string[];
  workedExample?: string;
}

export interface ActivityBase {
  id: string;
  grade: Grade;
  domain: string;
  title: string;
  objective: string;
  standards: string[];
  template: ActivityTemplateId;
  difficulty: Difficulty;
  lesson: Lesson;
}

export interface ArrayTemplateSettings {
  maxGroups: number;
  maxGroupSize: number;
}

export type ActivitySettings = ArrayTemplateSettings | { min: number; max: number };

export interface Activity extends ActivityBase {
  status: "built" | "coming-soon";
  settings?: ActivitySettings;
}

export function validateActivity(activity: Activity): string[] {
  const errors: string[] = [];

  if (!activity.id.trim()) {
    errors.push(`${activity.id}: activity id is required`);
  }
  if (!activity.title.trim()) {
    errors.push(`${activity.id}: title is required`);
  }
  if (!activity.objective.trim()) {
    errors.push(`${activity.id}: objective is required`);
  }

  if (activity.status === "built" && activity.standards.length === 0) {
    errors.push(`${activity.id}: built activities must reference at least one standard anchor`);
  }

  if (!SUPPORTED_ACTIVITY_TEMPLATES.includes(activity.template)) {
    errors.push(`${activity.id}: unsupported template "${String(activity.template)}"`);
  }

  const hints = activity.lesson?.hints ?? [];
  if (hints.length < 2) {
    errors.push(`${activity.id}: at least two hint stages are required`);
  } else {
    hints.forEach((hint, index) => {
      if (!hint.trim()) {
        errors.push(`${activity.id}: hint ${index + 1} must not be empty`);
      }
    });
  }

  if (!activity.lesson || !activity.lesson.intro.trim()) {
    errors.push(`${activity.id}: lesson intro is required`);
  }

  if (activity.template === "array") {
    const settings = activity.settings as ArrayTemplateSettings | undefined;
    if (!settings) {
      errors.push(`${activity.id}: array template requires array settings`);
    } else {
      if (settings.maxGroups < 2) {
        errors.push(`${activity.id}: array maxGroups must be at least 2`);
      }
      if (settings.maxGroupSize < 2) {
        errors.push(`${activity.id}: array maxGroupSize must be at least 2`);
      }
    }
  }

  if (activity.template === "numeric-entry") {
    const numeric = activity.settings as { min?: number; max?: number } | undefined;
    if (
      numeric === undefined ||
      typeof numeric.min !== "number" ||
      typeof numeric.max !== "number" ||
      numeric.min > numeric.max
    ) {
      errors.push(`${activity.id}: numeric-entry template requires numeric min/max settings`);
    }
  }

  return errors;
}

export function validateActivities(activities: Activity[]): string[] {
  return activities.flatMap((activity) => validateActivity(activity));
}

export function validateBuiltTopic(topic: Topic): string[] {
  const activity: Activity = {
    id: topic.id,
    grade: topic.grade,
    domain: topic.domain,
    title: topic.title,
    objective: topic.objective,
    standards: topic.standards,
    template: topic.template,
    difficulty: topic.difficulty,
    status: topic.status,
    lesson: {
      intro: topic.intro,
      hints: topic.hints ?? [],
      workedExample: topic.workedExample,
    },
    settings: topic.settings,
  };
  return validateActivity(activity);
}

export function validateBuiltTopics(topics: Topic[]): string[] {
  return topics
    .filter((topic) => topic.status === "built")
    .flatMap((topic) => validateBuiltTopic(topic));
}
