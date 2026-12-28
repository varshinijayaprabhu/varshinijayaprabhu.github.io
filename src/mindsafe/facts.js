// Facts from Varshini's own code for MindSafe, built for the GATEWAYS 2025 hackathon (19 and 20 September 2025).
// A message gets a score from 0 to 1. Above 0.5 it is medium, above 0.8 it is high; both are hidden from the page.
export const LEVELS = [
  { name: "Low", rule: "Score up to 0.5", then: "The message stays", color: "#5fe0a6" },
  { name: "Medium", rule: "Above 0.5", then: "The message is hidden", color: "#ffc95c" },
  { name: "High", rule: "Above 0.8", then: "The message is hidden", color: "#ff7f8d" },
];
// The breathing exercise of the chat assistant: seconds to breathe in, hold, and breathe out.
export const BREATH = [4, 2, 6];
// Who hears about a report, by how serious the person says it is.
export const REPORTS = [
  { name: "Low", then: "Kept safely", color: "#5fe0a6" },
  { name: "Medium", then: "A guardian is told", color: "#ffc95c" },
  { name: "High", then: "A guardian and an NGO are told", color: "#ff7f8d" },
];
// Free helplines in India, checked in December 2026 on government pages (pib.gov.in).
export const HELP = [
  ["Childline", "1098", "For children, day and night"],
  ["Tele-MANAS", "14416", "For anyone who needs to talk"],
  ["Emergency", "112", "When someone is in danger now"],
];
