// Facts from DataGuard's own code (repo data_quality_framework). The numbers are a real run of that code on
// 12 made-up rows, done on 27 December 2026: 8 rows came out clean and 4 were set aside, each with a reason.
export const RUN = { rows: 12, clean: 8, aside: 4, trust: 99.57 };
export const SEVEN = [
  { name: "Completeness", ask: "Is anything missing?", score: 97.5, color: "#5ff0d0" },
  { name: "Accuracy", ask: "Are the numbers believable?", score: 100, color: "#7fd4ff" },
  { name: "Validity", ask: "Does it follow the rules?", score: 100, color: "#b9a4ff" },
  { name: "Consistency", ask: "Does it all agree?", score: 99.5, color: "#ff9fd0" },
  { name: "Uniqueness", ask: "Is every row there only once?", score: 100, color: "#ffb27a" },
  { name: "Integrity", ask: "Is the structure whole?", score: 99.98, color: "#ffd968" },
  { name: "Lineage", ask: "Are there gaps in the chain?", score: 100, color: "#a8ee7c" },
];
// Below this trust score the data is repaired and checked once more.
export const PASS = 95;
// Why a row goes to the separate shelf.
export const REASONS = ["A copy", "Strange value", "Too empty"];
