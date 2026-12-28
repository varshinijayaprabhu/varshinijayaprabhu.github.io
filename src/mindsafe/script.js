// What Varshini says on the way to MindSafe and in its world. Everything comes from her own hackathon code (see facts.js).
export const SAY = {
  fly: "Our ship is waiting! Next is my calmest planet: MindSafe.",
  land: "It is always evening here. Soft lights, quiet gardens, and one promise: you are safe.",
  welcome: "Welcome to the MindSafe world! And this little butterfly is our guardian. It never leaves anyone alone.",
  problem: "So what is the problem? Children spend a lot of time online. Kind messages reach them, but hurtful ones reach them too, and often nobody notices.",
  need: "And many of them stay quiet, because they feel afraid or ashamed. That is why I wanted one safe place that protects, listens and helps.",
  shield: "First, the shield. It is a browser extension. It reads the words and pictures on a page, and hides the harmful ones.",
  levels: "Machine learning gives every message a level. Low can stay, medium and high are hidden, and unsafe pictures are blurred.",
  listen: "Second, the listening tree. It is a chat assistant. It asks how you feel, answers kindly, and suggests small exercises to calm the mind.",
  breathe: "Let's try one together. Breathe in slowly. Hold. And gently, breathe out.",
  care: "And if someone sounds like they are in danger, it does not just keep chatting. It shows helplines, and asks them to reach a person they trust.",
  report: "Third, a private way to ask for help. You can report abuse without giving your name, and say how serious it is. The serious ones go to a guardian and to an NGO.",
  parents: "And parents get a dashboard. It shows what was hidden, and when, so they can help early.",
  special: "What makes it stand out? It does not only block. It protects, it listens and it helps, all in one place.",
  how: "How did I build it? For a hackathon called GATEWAYS, in September 2025. There are three apps, and one home page that brings them together.",
  stack: "My tools: React and Flask for the apps, MongoDB for the data, a Chrome extension, and ready-trained models from Hugging Face.",
  skills: "And I learned a lot: building a browser extension, using language and image models, and designing with care for people who may be hurting.",
  help: "One important thing: MindSafe is a student project, not a doctor. If you ever need help, please talk to someone you trust, or call a helpline.",
  links: "There is no live page, but the full code is on GitHub, together with a demo video. Just press the button on the right!",
  last: "So that is MindSafe: protecting minds, preventing harm.",
};

export const MINDSAFE_LINES = Object.entries(SAY).map(([id, text], n) => ({
  id: `01-mindsafe-${String(n + 1).padStart(2, "0")}-${id}`,
  text,
  where: "The MindSafe world",
}));
