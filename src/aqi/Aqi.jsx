// Aqi.jsx: the third project planet, a city whose air goes from dangerous to clean while Varshini explains AQI Insight.
import { publications } from "../data";
import Planet from "../planet/Planet";
import { SIX, TABLES } from "./facts";
import games from "./games";
import { SAY } from "./script";

const PAGES = {
  score: ["How the score works", "Six readings, one number"],
  backup: ["When live data stops", "Three places to look"],
  features: ["Inside the app", "Heat map, history, calendar and news"],
  special: ["Why it stands out", "Clear for everyone, and hard to stop"],
  how: ["How I built it", "From live readings to a map"],
  stack: ["Tech stack", "Everything I used"],
  skills: ["What I learned", "Skills from this project"],
  paper: ["From an idea to a paper", "Hackathon and journal"],
  next: ["What comes next", "This project is still in progress"],
  links: ["See more", "Project code and paper"],
};
// Where the screens open.
const BOARD = 56.2;
const ROOM = 97;
const END = 170;
const PAPER = publications.find((p) => /AQI-INSIGHT/i.test(p.title))?.links?.journal;

const load = () => import("./scene").then((m) => m.createAqi);

async function walk({ scene, say, wait, open, go, gone, play, loop, title, steam, showLinks }) {
  await wait(300);
  loop("ship", 0.09);
  const down = scene.land();
  scene.point(true);
  await say(SAY.land);
  scene.point(false);
  await down;
  if (gone()) return;
  loop("ship", 0.02);
  play("land");
  steam(true);
  await wait(520);
  if (gone()) return;
  scene.stepOut();
  scene.air(3);
  title(["Welcome", "AQI Insight, air quality for every place"]);
  await wait(250);
  steam(false);
  scene.wave(true);
  await say(SAY.welcome);
  scene.wave(false);
  if (gone()) return;

  title(["The problem", "Bad air is often invisible"]);
  scene.air(1);
  await go("street");
  if (gone()) return;
  scene.point(true);
  const look = wait(4300).then(() => {
    if (gone()) return;
    scene.lens(true);
    play("scan");
  });
  await say(SAY.problem);
  await look;
  if (gone()) return;
  title(["Why we need to know", "We breathe it all day"]);
  scene.reveal(true);
  scene.air(2.4);
  play("heat");
  await say(SAY.need);
  scene.point(false);

  if (gone()) return;
  title(["Six troublemakers", "What AQI Insight watches"]);
  scene.reveal(false);
  scene.air(1.6);
  await go("six");
  if (gone()) return;
  scene.point(true);
  const roll = (async () => {
    await wait(1900);
    for (let i = 0; i < SIX.length; i++) {
      if (gone()) return;
      scene.trouble(i);
      title([TABLES[SIX[i]].name, TABLES[SIX[i]].say]);
      await wait(1250);
    }
  })();
  await say(SAY.six);
  await roll;
  scene.trouble(-1);
  scene.point(false);

  if (gone()) return;
  title(PAGES.score);
  await go("board");
  await open(BOARD, "score");
  await say(SAY.score);
  await wait(700);
  scene.point(false);

  if (gone()) return;
  scene.hide();
  title(["A live map", "Any place, and all of India"]);
  await go("map");
  if (gone()) return;
  scene.point(true);
  scene.live(true);
  play("planet");
  await say(SAY.map);
  scene.point(false);

  if (gone()) return;
  await go("room");
  title(PAGES.backup);
  await open(ROOM, "backup");
  await say(SAY.backup);
  await wait(700);
  scene.point(false);

  if (gone()) return;
  scene.hide();
  title(["Six levels of air", "From hazardous to good"]);
  scene.air(5);
  await go("start");
  if (gone()) return;
  scene.gates();
  await Promise.all([scene.walk("levels", 3.5), say(SAY.levels)]);
  play("clean");
  if (gone()) return;
  scene.air(0);

  title(PAGES.features);
  await go("end");
  for (const page of ["features", "special", "how", "stack", "skills", "paper", "next"]) {
    if (gone()) return;
    title(PAGES[page]);
    await open(END, page);
    await say(SAY[page]);
    await wait(700);
  }

  // She hands over the code and the paper; their buttons stay from here on.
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
  title(["AQI Insight", "Air quality monitoring and advice"]);
  await wait(700);
  scene.wave(true);
  await say(SAY.last);
  scene.wave(false);
}

export default function Aqi(props) {
  return (
    <Planet
      {...props}
      project="AQI Insight"
      look="p-haze"
      home={["Landing on AQI Insight", "Project planet 3"]}
      intro="A smoky city with a secret in its air. See what hides there, and how one number helps people breathe better."
      next="Fly to the next planet"
      load={load}
      walk={walk}
      games={games}
      more={PAPER ? [{ label: "Read the paper", href: PAPER }] : []}
    />
  );
}
