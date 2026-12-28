// What Varshini says on the way to ForecastIQ and in its world. Every number comes from her own notebook (see facts.js).
export const SAY = {
  fly: "Our ship is here! Next stop: my weather planet, ForecastIQ.",
  land: "We are going down through the clouds. Hold on, it can get a little bumpy!",
  welcome: "Welcome to the ForecastIQ world! Here, every island has its own weather.",
  balloons: "Look at the balloons. Each one stands for a real place in India, with the temperature and the rain my project predicts for it.",
  problem: "So what is the problem? Weather changes fast, and it changes everybody's plans: a farmer, a traveller, even you, standing without an umbrella!",
  need: "That is why we need a forecast. If we know early, we can protect the crops, plan our trips, and stay safe.",
  air: "But the sky is not only clouds. Dust, smoke and gases are up there too. So I asked: can the air quality also help to read the weather?",
  data: "To find out, I used more than six thousand real weather records, from all over India.",
  inputs: "ForecastIQ reads 14 things: the place, the weather around it, and six air pollutants listed by the World Health Organization.",
  clean: "Rain was the tricky part. On most days there is no rain at all, so I reshaped the rain numbers before teaching the machine.",
  models: "Then five models had a race. For rain, Extra Trees won with almost 93 percent. For the type of temperature, XGBoost won with 97.7 percent.",
  answers: "And it gives four answers together: will it rain, how much, how many degrees, and whether that is cold, moderate or hot.",
  test: "Let's test it on a day in Goa it has never seen. It says rain, and 26.3 degrees. The real day had rain, and 26.4 degrees!",
  special: "What makes it stand out? It reads the weather and the air together, gives four answers at once, and even makes a PDF report for you.",
  how: "How did I build it? I explored the data, chose the 14 readings, trained and compared the models, saved them, and put them inside a web app.",
  stack: "My tools were Python and pandas for the data, scikit-learn, XGBoost and LightGBM for the models, and Streamlit for the app.",
  skills: "And I learned a lot: handling real weather data, choosing the right model for each question, and turning it into an app people can use.",
  links: "You can try it too! Here is the live page, and here is the full code on GitHub. Just press the buttons on the right!",
  last: "So that is ForecastIQ. It listens to the air, and tells you what the sky may do next!",
};

export const FORECAST_LINES = Object.entries(SAY).map(([id, text], n) => ({
  id: `01-forecast-${String(n + 1).padStart(2, "0")}-${id}`,
  text,
  where: "The ForecastIQ world",
}));
