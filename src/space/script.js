// What pocket-sized Varshini says from the strange remote to the project galaxy. Planet lines are named after the projects in ../data.js.
export const REMOTE = {
  notice: "Hey, what did you find there? What are you doing?",
  warn: "Wait, wait! Don't press that button! We don't even know what it does!",
  taken: "Whoa! What did you do? It's pulling us up! Hold on!",
};

export const GALAXY = {
  where: "Where are we? Wait a minute, I know this place!",
  every: "This is my own little galaxy. Every planet here is a project I worked on!",
};

export const PLANETS = {
  "Carbon Pulse": "That smoky one over there is Carbon Pulse.",
  ForecastIQ: "The blue one, with all the clouds, is ForecastIQ.",
  "AQI Insight": "Half clear, half hazy? That is AQI Insight.",
  MindSafe: "The calm one, safe inside its shield, is MindSafe.",
  DataGuard: "And the one with data flying all around it is DataGuard.",
};

export const LAST = "So this is my universe of projects. Not bad for one mysterious button!";

const lines = [
  ...Object.entries(REMOTE).map(([id, text]) => [id, text, "The strange remote"]),
  ...Object.entries(GALAXY).map(([id, text]) => [id, text, "The project galaxy"]),
  ...Object.entries(PLANETS).map(([title, text]) => [title.toLowerCase().replace(/\W+/g, "-"), text, "The project galaxy"]),
  ["last", LAST, "The project galaxy"],
];

export const SPACE_LINES = lines.map(([id, text, where], n) => ({
  id: `01-space-${String(n + 1).padStart(2, "0")}-${id}`,
  text,
  where,
}));
