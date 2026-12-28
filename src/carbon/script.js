// What Varshini says in the Carbon Pulse world. Every number comes from her own notebook (see facts.js).
export const SAY = {
  land: "Hold on! The ship is landing by itself. This is my first project planet: Carbon Pulse!",
  welcome: "Welcome to the Carbon Pulse world! Look around: here, every vehicle shows the pollution it makes.",
  meter: "See the small meter floating above each vehicle? It tells how many grams of carbon dioxide come out for every kilometre.",
  colours: "Green means less, and red means a lot more. It depends on the engine, and on how much fuel it drinks.",
  gas: "And this is carbon dioxide: one carbon and two oxygen. It is not a villain. Plants need it, and a little of it keeps the Earth warm.",
  heat: "But when we burn petrol and diesel, too much of it goes up. It holds the heat like a thick blanket, and the Earth gets hotter.",
  hybrid: "Now let's compare. This small hybrid car gives out about 111 grams for every kilometre.",
  suv: "This small SUV? About 230 grams. More than double!",
  pickup: "And this big pickup truck gives 329 grams. That is almost three times the hybrid car!",
  question: "So my question was: can a machine tell this number, just by looking at a few details of the vehicle?",
  data: "First, I needed data. I used the real details of more than a thousand vehicles from the year 2019.",
  inputs: "The machine learns from four things: city fuel, highway fuel, both combined, and the engine size.",
  models: "Then I trained different models and compared them. Linear regression scored 0.84, and random forest was the best, with 0.97.",
  forest: "Why is it called a forest? Because it has 300 decision trees. Each tree makes its own guess, and the average becomes the answer.",
  test: "Let's test it with a truck it has never seen. It says 308 grams. The real value is 306. So close!",
  why: "That is why I built this. If we know the number before we choose, we can choose a cleaner vehicle, and the air gets cleaner too.",
  app: "And it is a real web app. Type those four numbers, press one button, and it tells you the carbon dioxide.",
  links: "Want to try it yourself? Here is the live page, and here is the full code on GitHub. Just press the buttons on the right!",
  last: "So that is Carbon Pulse: a small machine learning project, for a big problem!",
  // Added later, so they keep the numbers after the first nineteen.
  special: "What makes it special? Most people never see this number. Here, four simple details are enough to find it.",
  how: "How did I build it? I cleaned the data, filled the missing values, found what matters most, trained the models, tested them, and connected one to a web app.",
  stack: "My tools were Python, pandas and scikit-learn for the machine learning, Flask to connect it, and HTML, CSS and JavaScript for the page.",
  skills: "And what did I learn? To prepare real data, to compare models fairly, and to turn a notebook into something people can really use.",
};

export const CARBON_LINES = Object.entries(SAY).map(([id, text], n) => ({
  id: `01-carbon-${String(n + 1).padStart(2, "0")}-${id}`,
  text,
  where: "The Carbon Pulse world",
}));
