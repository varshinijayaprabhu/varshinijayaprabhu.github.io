// What Varshini says on the way to AQI Insight and in its world. Everything comes from her own code and paper (see facts.js).
export const SAY = {
  fly: "Ready to fly again? Next stop: my air quality planet, AQI Insight.",
  land: "Look down there. It is so smoky, we can hardly see the ground!",
  welcome: "Welcome to the AQI Insight world! And meet my little helper: this penguin feels whatever the air feels.",
  problem: "Here is the problem. Bad air is often invisible. This street looks normal, but look through the lens: the air is full of tiny dust and gases!",
  need: "And we breathe it all day, without knowing. If we can see the number, we can wear a mask, stay inside, or choose a better time to go out.",
  six: "My project watches six troublemakers: fine dust, coarse dust, nitrogen dioxide, sulphur dioxide, ozone and carbon monoxide.",
  score: "Each one gets its own score, and the highest score becomes the AQI, the Air Quality Index. One number that anyone can understand.",
  map: "Tap any place on the map, or search for it, and you get the live air there. It also checks more than a thousand points across India, twice a day.",
  backup: "And if the live data stops, it does not give up. It looks in older searches, then in the saved India map, and finds the nearest answer.",
  levels: "Now walk with me, from the worst air to the best. Watch the colours, and watch my penguin. At every level, the app also tells you what to do.",
  features: "You can also see a heat map, the last thirty days, an air calendar, and fresh climate news.",
  special: "What makes it stand out? One number, a colour, a mood and clear advice. And it keeps working, even when the live data fails.",
  how: "How did I build it? I collected the live readings, turned them into one score, saved them in a database, and drew everything on a map.",
  stack: "My tools: Python and FastAPI behind the scenes, PostgreSQL for the data, and React with Leaflet for the map.",
  skills: "And I learned a lot: working with live data, planning for failures, and building a complete app, from the database to the screen.",
  paper: "This idea also went to an ISRO hackathon, and in March 2026, my paper about it was published in a journal.",
  next: "And it is still growing. Next, I want to add smarter forecasts, alerts, and more languages.",
  links: "There is no live page yet, but the full code is on GitHub, and you can read the paper too. Just press the buttons on the right!",
  last: "So that is AQI Insight. It makes invisible air visible!",
};

export const AQI_LINES = Object.entries(SAY).map(([id, text], n) => ({
  id: `01-aqi-${String(n + 1).padStart(2, "0")}-${id}`,
  text,
  where: "The AQI Insight world",
}));
