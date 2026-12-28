// Forecast.jsx: the second project planet, floating weather islands where Varshini explains ForecastIQ.
import Planet from "../planet/Planet";
import games from "./games";
import { SAY } from "./script";

const PAGES = {
  data: ["The data", "6,562 weather records from India"],
  inputs: ["What it reads", "14 readings, six of them about the air"],
  clean: ["The tricky part", "Most days have no rain"],
  models: ["Choosing the models", "Five models, two questions"],
  test: ["Testing it", "A day in Goa it never saw"],
  special: ["Why it stands out", "Weather and air, together"],
  how: ["How I built it", "From records to a web app"],
  stack: ["Tech stack", "Everything I used"],
  skills: ["What I learned", "Skills from this project"],
  links: ["Try it yourself", "Live page and project code"],
};
// Where the screens open.
const LAB = 70;
const END = 121;

const load = () => import("./scene").then((m) => m.createForecast);

async function walk({ scene, say, wait, open, go, gone, play, loop, title, steam, showLinks }) {
  await wait(300);
  loop("ship", 0.09);
  const down = scene.land();
  scene.point(true);
  await say(SAY.land);
  scene.point(false);
  await down;
  if (gone()) return;
  loop("ship", 0.015);
  play("land");
  steam(true);
  await wait(520);
  if (gone()) return;
  scene.stepOut();
  title(["Welcome", "ForecastIQ, weather prediction tool"]);
  await wait(250);
  steam(false);
  scene.wave(true);
  await say(SAY.welcome);
  scene.wave(false);
  if (gone()) return;

  title(["Every balloon is a real place", "With the weather my project predicts"]);
  await go("balloons");
  if (gone()) return;
  scene.visit(0);
  await wait(400);
  await say(SAY.balloons);

  if (gone()) return;
  title(["The problem", "Weather changes everybody's plans"]);
  scene.weather("farm");
  await wait(500);
  loop("rain", 0.05);
  play("thunder");
  await go("farm", SAY.problem);
  if (gone()) return;
  title(["Why we need a forecast", "Knowing early keeps us ready"]);
  scene.weather("clearing");
  loop("rain", 0.015);
  scene.point(true);
  await say(SAY.need);
  scene.point(false);

  if (gone()) return;
  title(["Something in the air", "Can air quality help to read the weather?"]);
  scene.weather("air");
  loop("rain", 0);
  play("wind");
  await go("air");
  scene.point(true);
  await say(SAY.air);
  scene.point(false);

  if (gone()) return;
  scene.weather("lab");
  title(PAGES.data);
  await go("lab");
  for (const page of ["data", "inputs", "clean", "models"]) {
    if (gone()) return;
    title(PAGES[page]);
    await open(LAB, page);
    await say(SAY[page]);
    await wait(600);
    scene.point(false);
    await wait(250);
  }

  if (gone()) return;
  scene.hide();
  scene.weather("answers");
  title(["Four answers together", "Shown here for Goa, 8 September 2023"]);
  await go("answers");
  scene.point(true);
  const show = (async () => {
    for (let i = 1; i <= 4; i++) {
      if (gone()) return;
      scene.answers(i);
      play("planet");
      await wait(1500);
    }
  })();
  await say(SAY.answers);
  await show;
  scene.point(false);

  if (gone()) return;
  scene.weather("end");
  title(PAGES.test);
  await go("end");
  play("clean");
  for (const page of ["test", "special", "how", "stack", "skills"]) {
    if (gone()) return;
    title(PAGES[page]);
    await open(END, page);
    await say(SAY[page]);
    await wait(700);
  }

  // She hands over the live page and the code; their buttons stay from here on.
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
  title(["ForecastIQ", "Weather prediction with machine learning"]);
  await wait(700);
  scene.wave(true);
  await say(SAY.last);
  scene.wave(false);
}

export default function Forecast(props) {
  return (
    <Planet
      {...props}
      project="ForecastIQ"
      look="p-sky"
      home={["Landing on ForecastIQ", "Project planet 2"]}
      intro="Islands in the sky, each with its own weather. See how a machine reads the air and predicts what comes next."
      next="Fly to the next planet"
      load={load}
      walk={walk}
      games={games}
    />
  );
}
