// Mindsafe.jsx: the fourth project planet, an evening garden that protects, listens and helps while Varshini explains MindSafe.
import Planet from "../planet/Planet";
import { BREATH, HELP } from "./facts";
import games from "./games";
import { SAY } from "./script";

const PAGES = {
  levels: ["How the shield decides", "Low, medium or high"],
  parents: ["A dashboard for parents", "So they can help early"],
  special: ["Why it stands out", "It protects, listens and helps"],
  how: ["How I built it", "At the GATEWAYS 2025 hackathon"],
  stack: ["Tech stack", "Everything I used"],
  skills: ["What I learned", "Skills from this project"],
  help: ["If you ever need help", `${HELP[0][0]} ${HELP[0][1]}, ${HELP[1][0]} ${HELP[1][1]}`],
  links: ["See more", "Project code and demo video"],
};
// Where the screens open.
const BOARD = 63.2;
const TOWER = 125.2;
const END = 148;

const load = () => import("./scene").then((m) => m.createMindsafe);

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
  title(["Welcome", "MindSafe, a safer place online"]);
  await wait(250);
  steam(false);
  scene.wave(true);
  await say(SAY.welcome);
  scene.wave(false);
  if (gone()) return;

  title(["The problem", "Not every message is kind"]);
  scene.flow(true);
  await go("phone");
  if (gone()) return;
  scene.point(true);
  const hurt = wait(4600).then(() => !gone() && scene.gloom(true));
  await say(SAY.problem);
  await hurt;
  if (gone()) return;
  title(["Why it matters", "Many children stay quiet"]);
  scene.point(false);
  await say(SAY.need);

  if (gone()) return;
  title(["1. It protects", "The shield, a browser extension"]);
  scene.gloom(false);
  scene.flow(false);
  await go("home");
  if (gone()) return;
  scene.point(true);
  scene.shield(true);
  play("clean");
  await say(SAY.shield);
  await wait(1200);
  scene.point(false);

  if (gone()) return;
  title(PAGES.levels);
  await go("board");
  await open(BOARD, "levels");
  await say(SAY.levels);
  await wait(900);
  scene.point(false);

  if (gone()) return;
  scene.hide();
  scene.shield(false);
  title(["2. It listens", "The listening tree, a chat assistant"]);
  scene.listen(true);
  await go("tree");
  if (gone()) return;
  scene.point(true);
  play("planet");
  await say(SAY.listen);
  scene.point(false);
  if (gone()) return;
  title(["Let's breathe together", `In for ${BREATH[0]}, hold for ${BREATH[1]}, out for ${BREATH[2]}`]);
  scene.breathe(true);
  await Promise.all([say(SAY.breathe), wait(BREATH.reduce((a, b) => a + b) * 1000 + 200)]);
  if (gone()) return;
  scene.breathe(false);
  title(["When someone may be in danger", "People who can help"]);
  scene.care(true);
  play("planet");
  await say(SAY.care);
  await wait(500);

  if (gone()) return;
  title(["3. It helps", "A private way to ask for help"]);
  scene.care(false);
  scene.listen(false);
  await go("report");
  if (gone()) return;
  scene.point(true);
  const post = (async () => {
    await wait(2600);
    for (const [i, ms] of [[0, 2600], [1, 3000], [2, 4200]]) {
      if (gone()) return;
      scene.report(i);
      play("tap");
      await wait(ms);
    }
  })();
  await say(SAY.report);
  await post;
  scene.point(false);

  if (gone()) return;
  scene.report(-1);
  title(PAGES.parents);
  await go("parents");
  await open(TOWER, "parents");
  await say(SAY.parents);
  await wait(900);
  scene.point(false);

  if (gone()) return;
  scene.hide();
  await go("end");
  for (const page of ["special", "how", "stack", "skills", "help"]) {
    if (gone()) return;
    title(PAGES[page]);
    await open(END, page);
    await say(SAY[page]);
    await wait(page === "help" ? 1800 : 700);
  }

  // She hands over the code; its button stays from here on.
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
  scene.lanterns(true);
  play("clean");
  title(["MindSafe", "Protecting minds, preventing harm"]);
  await wait(1200);
  scene.wave(true);
  await say(SAY.last);
  scene.wave(false);
}

export default function Mindsafe(props) {
  return (
    <Planet
      {...props}
      project="MindSafe"
      look="p-dusk"
      home={["Landing on MindSafe", "Project planet 4"]}
      intro="A quiet evening garden with one promise: nobody here has to face hurtful things alone."
      next="Fly to the next planet"
      load={load}
      walk={walk}
      games={games}
    />
  );
}
