export type View =
  | { name: "home" }
  | { name: "curriculum" }
  | { name: "progress" }
  | { name: "activity"; topicId: string };
