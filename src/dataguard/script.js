// What Varshini says on the way to DataGuard and in its world. Everything comes from the project's own code (see facts.js).
export const SAY = {
  fly: "One more planet to see! This one is full of treasure: DataGuard.",
  land: "Look at all that sparkle! On this planet, data is treasure. Every gem down there is one row of somebody's data.",
  welcome: "Welcome to the DataGuard world! And this little crystal dragon is the guard. It takes care of every single gem.",
  problem: "So what is the problem? Real data is messy. Some values are missing, some are wrong, and some rows come twice.",
  need: "And if you build on messy data, everything on top of it can fall: a chart, a report, even an AI model. That is why data needs a guard.",
  gather: "First, we gather. You can upload a file, connect an API, or read a table from a web page. It all flows into one river.",
  repair: "Second, we repair. Missing values are filled, dates and emails get one format, and values that break a rule are fixed when possible.",
  keep: "But nothing is thrown away. Copies and strange values go to a separate shelf, with a note that says why. Then a person can decide.",
  score: "Third, we score. Seven crystals check the data in seven ways, and together they give one trust score.",
  loop: "And if the trust score is below 95, the data goes around once more, and then it is checked again.",
  seven: "These are the seven: completeness, accuracy, validity, consistency, uniqueness, integrity and lineage. Each one is scored out of 100.",
  report: "At the end, you get a dashboard, a PDF report and the clean data. You also get a private code, to open the report again for seven days.",
  special: "What makes it stand out? It does not only find problems. It repairs what it can, keeps what it cannot, and always tells you why.",
  how: "How did we build it? It was a team project at Gesix Solutions, during my internship, and I led the team.",
  stack: "Our tools: React and Tailwind for the screens, FastAPI and pandas behind them, Great Expectations for the checks, and Supabase to store the results.",
  skills: "And I learned a lot: leading a team, designing a data pipeline from start to end, and turning quality into rules that a computer can check.",
  links: "The project is still growing, but you can try it today! The live page and the code are here. Just press the buttons on the right!",
  last: "So that is DataGuard, the last of my project planets. Clean data, safe treasure!",
};

export const DATAGUARD_LINES = Object.entries(SAY).map(([id, text], n) => ({
  id: `01-dataguard-${String(n + 1).padStart(2, "0")}-${id}`,
  text,
  where: "The DataGuard world",
}));
