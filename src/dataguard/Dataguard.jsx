// Dataguard.jsx: the fifth and last project planet, a crystal valley where gems are data and Varshini explains DataGuard.
import Planet from "../planet/Planet";
import { PASS } from "./facts";
import games from "./games";
import { SAY } from "./script";

const PAGES = {
  seven: ["The seven checks", "Each one is scored out of 100"],
  report: ["What you get back", "Scores, a report and clean data"],
  special: ["Why it stands out", "It repairs, keeps and explains"],
  how: ["How we built it", "A team project at Gesix Solutions"],
  stack: ["Tech stack", "Everything we used"],
  skills: ["What I learned", "Skills from this project"],
  links: ["Try it yourself", "Live page and project code"],
};
// Where the screens open.
const BOARD = 118;
const END = 146;

const load = () => import("./scene").then((m) => m.createDataguard);

async function walk({ scene, say, wait, open, go, gone, play, loop, title, steam, showLinks }) {
  await wait(300);
  loop("ship", 0.07);
  const down = scene.land();
  scene.point(true);
  await say(SAY.land);
  scene.point(false);
  await down;
  if (gone()) return;
  loop("ship", 0.01);
  loop("stars", 0.03);
  play("land");
  steam(true);
  await wait(520);
  if (gone()) return;
  scene.stepOut();
  title(["Welcome", "DataGuard, where data is treasure"]);
  await wait(250);
  steam(false);
  scene.wave(true);
  await say(SAY.welcome);
  scene.wave(false);

  if (gone()) return;
  title(["The problem", "Real data is messy"]);
  await go("tower");
  if (gone()) return;
  scene.point(true);
  await say(SAY.problem);
  if (gone()) return;
  title(["Why it matters", "Everything stands on data"]);
  const fall = wait(1700).then(() => {
    if (gone()) return;
    scene.topple(true);
    play("thunder");
  });
  await say(SAY.need);
  await fall;
  await wait(700);
  scene.point(false);

  if (gone()) return;
  title(["1. Gather", "Files, APIs and web pages"]);
  scene.pour(true);
  await go("springs");
  if (gone()) return;
  scene.topple(false);
  scene.point(true);
  await say(SAY.gather);
  scene.point(false);

  if (gone()) return;
  title(["2. Repair", "Fix what can be fixed"]);
  await go("forge");
  if (gone()) return;
  scene.point(true);
  scene.repair(true);
  play("clean");
  await say(SAY.repair);
  if (gone()) return;
  title(["Nothing is thrown away", "Odd rows are kept, with a reason"]);
  scene.repair(false);
  scene.keep(true);
  play("tap");
  await say(SAY.keep);
  await wait(500);
  scene.point(false);

  if (gone()) return;
  title(["3. Score", "Seven checks, one trust score"]);
  await go("seven");
  if (gone()) return;
  scene.keep(false);
  scene.point(true);
  scene.score(true);
  play("scan");
  await Promise.all([say(SAY.score), wait(6600)]);
  if (gone()) return;
  title([`Below ${PASS}?`, "Then it goes around once more"]);
  scene.again(true);
  play("planet");
  await Promise.all([say(SAY.loop), wait(7000)]);
  scene.point(false);

  if (gone()) return;
  await go("board");
  for (const page of ["seven", "report"]) {
    if (gone()) return;
    title(PAGES[page]);
    await open(BOARD, page);
    await say(SAY[page]);
    await wait(900);
  }
  scene.point(false);

  if (gone()) return;
  scene.hide();
  scene.again(false);
  await go("end");
  for (const page of ["special", "how", "stack", "skills"]) {
    if (gone()) return;
    title(PAGES[page]);
    await open(END, page);
    await say(SAY[page]);
    await wait(page === "how" ? 1600 : 700);
  }

  // She hands over the live page and the code; the buttons stay from here on.
  if (gone()) return;
  title(PAGES.links);
  showLinks();
  await open(END, "links");
  await say(SAY.links);
  await wait(1800);
  if (gone()) return;
  scene.hide();
  scene.point(false);
  scene.view("last");
  scene.treasure(true);
  play("clean");
  title(["DataGuard", "Clean data, safe treasure"]);
  await wait(1200);
  scene.wave(true);
  await say(SAY.last);
  scene.wave(false);
}

export default function Dataguard(props) {
  return (
    <Planet
      {...props}
      project="DataGuard"
      look="p-gem"
      home={["Landing on DataGuard", "Project planet 5"]}
      intro="A crystal valley where data is treasure, and a little dragon keeps it clean and safe."
      next="Continue the story"
      load={load}
      walk={walk}
      games={games}
    />
  );
}
