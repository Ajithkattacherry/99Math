export type View =
  | { name: "city" }
  | { name: "district"; districtId: string }
  | { name: "mission"; missionId: string }
  | { name: "progress" }
  | { name: "profile" };
