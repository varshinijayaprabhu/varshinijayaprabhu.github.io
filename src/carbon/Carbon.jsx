// Carbon.jsx: the first project planet, a whole city about carbon dioxide where Varshini explains Carbon Pulse.
import Planet from "../planet/Planet";
import { VEHICLES } from "./facts";
import games from "./games";
import { SAY } from "./script";

const LINE_UP = [
  ["hybrid", "Hybrid car"],
  ["suv", "Small SUV"],
  ["pickup", "Big pickup truck"],
];
const PAGES = {
  question: ["The question", "Can a machine learn this?"],
  data: ["The data", "1,046 real vehicles from 2019"],
  inputs: ["What the model looks at", "Four simple details"],
  models: ["Choosing the model", "Random forest came first"],
  test: ["Testing it", "A truck it never saw"],
  app: ["The web app", "Python and Flask"],
  special: ["Why it stands out", "A number most people never see"],
  how: ["How I built it", "From raw data to a web app"],
  stack: ["Tech stack", "Everything I used"],
  skills: ["What I learned", "Skills from this project"],
  links: ["Try it yourself", "Live page and project code"],
};
// Where the screens open.
const LAB = 63.4;
const TEST = 96.4;
const APP = 113.8;

const load = () => import("./scene").then((m) => m.createCarbon);

async function walk({ scene, say, wait, open, go, gone, play, loop, title, steam, showLinks }) {
  await wait(300);
  loop("ship", 0.09);
  const down = scene.land();
  scene.point(true);
  await say(SAY.land);
  scene.point(false);
  await down;
  loop("ship", 0.02);
  play("land");
  steam(true);
  await wait(520);
  if (gone()) return;
  scene.stepOut();
  title(["Welcome", "Carbon Pulse, CO₂ emission predictor"]);
  await wait(250);
  steam(false);
  scene.wave(true);
  await say(SAY.welcome);
  scene.wave(false);
  if (gone()) return;

  title(["Every vehicle has a meter", "Grams of CO₂ for every kilometre"]);
  await go("road");
  if (gone()) return;
  scene.follow();
  await wait(500);
  await say(SAY.meter);
  if (gone()) return;
  scene.view("road");
  scene.point(true);
  await say(SAY.colours);
  scene.point(false);

  title(["Why carbon dioxide matters", "Useful, until there is too much"]);
  await go("gas", SAY.gas);
  if (gone()) return;
  scene.point(true);
  scene.heat(true);
  play("heat");
  await say(SAY.heat);
  scene.point(false);

  for (const [id, name] of LINE_UP) {
    if (gone()) return;
    title([name, `Prediction: ${VEHICLES[id].co2} g of CO₂ per km`]);
    await go(id);
    scene.point(true);
    play("scan");
    await say(SAY[id]);
    scene.point(false);
  }

  if (gone()) return;
  title(["The question", "Can a machine learn this?"]);
  await go("lab");
  for (const page of ["question", "data", "inputs", "models"]) {
    if (gone()) return;
    title(PAGES[page]);
    await open(LAB, page);
    await say(SAY[page]);
    await wait(500);
    scene.point(false);
    await wait(250);
  }

  if (gone()) return;
  scene.hide();
  title(["Random forest", "300 decision trees, one answer"]);
  await go("forest");
  if (gone()) return;
  scene.point(true);
  scene.vote();
  play("votes");
  await say(SAY.forest);
  scene.point(false);

  title(PAGES.test);
  await go("test");
  await open(TEST, "test");
  await say(SAY.test);
  await wait(700);
  if (gone()) return;
  scene.hide();
  scene.point(false);

  title(["Why I built it", "Know the number, choose cleaner"]);
  await go("end");
  if (gone()) return;
  scene.clean();
  play("clean");
  await say(SAY.why);
  title(PAGES.app);
  if (gone()) return;
  scene.view("app");
  await wait(700);
  await open(APP, "app");
  await say(SAY.app);
  await wait(700);
  // What makes it special, how it was built, with which tools, and what she learned.
  for (const page of ["special", "how", "stack", "skills"]) {
    if (gone()) return;
    title(PAGES[page]);
    await open(APP, page);
    await say(SAY[page]);
    await wait(600);
  }
  // She hands over the live page and the code; their buttons stay from here on.
  title(PAGES.links);
  if (gone()) return;
  showLinks();
  await open(APP, "links");
  await say(SAY.links);
  await wait(1800);
  if (gone()) return;
  scene.hide();
  scene.point(false);
  scene.view("last");
  title(["Carbon Pulse", "CO₂ emission predictor with machine learning"]);
  await wait(700);
  scene.wave(true);
  await say(SAY.last);
  scene.wave(false);
  }

export default function Carbon(props) {
  return (
    <Planet
      {...props}
      project="Carbon Pulse"
      look="c-city"
      home={["Landing on Carbon Pulse", "Project planet 1"]}
      intro="A whole city that shows how much carbon dioxide every vehicle gives out, and how a machine can predict it."
      next="Fly to the next planet"
      load={load}
      walk={walk}
      games={games}
    />
  );
}
