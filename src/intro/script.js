// Words for the opening. The answers only change what the driver says; nothing is stored or sent.
export const WHO = [
  { id: "recruiter", label: "I'm a recruiter", echo: "A recruiter", driver: "Recruiters usually find the front gate. You found the haunted forest!" },
  { id: "developer", label: "I'm a developer", echo: "A developer", driver: "A developer, alone in the dark, chasing a strange noise? Sounds like debugging to me!" },
  { id: "student", label: "I'm a student", echo: "A student", driver: "A student, out here this late? And I thought deadlines were scary!" },
  { id: "friend", label: "I'm a friend", echo: "A friend", driver: "A friend who walks through a haunted forest to visit? That's a good friend!" },
  { id: "curious", label: "I'm just curious", echo: "A curious one", driver: "Just curious, were you? Curious people always find the best places. Eventually!" },
];

export const WHY = [
  { id: "hire", label: "To hire someone", driver: "Looking to hire someone? Then I know exactly which house you need." },
  { id: "projects", label: "To see projects", driver: "You want to see projects? I know a house where every one has its own little world." },
  { id: "varshini", label: "To learn about Varshini", driver: "Looking for Varshini? Lucky you. I'm heading straight to that house." },
  { id: "work", label: "To work together", driver: "Looking for someone to work with? I know just the door to knock on." },
  { id: "lost", label: "Honestly, I'm lost", driver: "Lost? It happens to the best of us. I know a house where visitors are always welcome." },
];

export const LINES = {
  wake: "Come on, hurry! If you want to be saved, run towards the ringing! Fast, fast!",
  phone: "Quick, quick! Pick it up! Pick up the phone!",
  who: "Heyy, who are you? We do not get many visitors here. What kind of visitor are you?",
  why: (who) => `${who.echo}. How interesting. And why have you come?`,
  warn: "Then you have taken a very wrong turn. Do not move. They have seen your light.",
  dark: "My torch! Something is out there, and it's coming closer. Wait, are those headlights?",
  found: "Hey! Over here! Come on, come on, hurry! Someone is right behind you!",
  game: "They've blown out my lantern! They can't stand light. Catch those three fireflies! Fast, fast!",
  won: "Yes! That scared them off! Now jump in! Come on, quick, before they come back!",
  go: "Hold on tight! Go, go, go!",
  hours: "Hour after hour, the road rolls on. Midnight slips into morning, and the dark forest is left far behind.",
  dawn: "Six hours on the road, and look, the sun is up! We're almost there.",
  house: "And here we are! This is the place where you'll get to know all about Varshini.",
  kitchen: "Wow, something smells good! That's fresh filter coffee in the kitchen.",
  pooja: "There's an open courtyard with a tulsi plant, and a peaceful little pooja room. It feels like home.",
  toDog: "Hey there, little buddy! We have a visitor who wants to get to know Varshini. Take them in, and find them a good seat!",
  dogHello: "Bow wow! Bow wow!",
  follow: "Ha, you've made a friend already! Just follow that happy little puppy. Enjoy your visit!",
  sofa: "The puppy is wagging its tail at the big wooden seat. I think it's for me.",
  guideHello: "Hi, I'm Varshini! Well, the pocket-sized version. Welcome to my home! I see you've already made a friend.",
  guideNext: (read) =>
    read
      ? "So now you know me in short. Whenever you're ready, I'll show you the rest of my story."
      : "You can come back to my little book any time. Whenever you're ready, I'll show you my story.",
};

// Lines spoken by everyone except Varshini. Each has a recording with its own voice and mood (see voice-maker/make_cast.py).
const line = (part, id, text) => ({ id: `05-${part}-${id}`, part, text, where: "The opening" });
export const CAST_LINES = [
  ...["wake", "phone"].map((id) => line("stranger", id, LINES[id])),
  line("caller", "who", LINES.who),
  ...WHO.map((w) => line("caller", `why-${w.id}`, LINES.why(w))),
  line("caller", "warn", LINES.warn),
  ...["found", "game", "won", "go", "dawn", "house", "toDog", "follow"].map((id) => line("driver", id, LINES[id])),
  ...WHO.map((w) => line("driver", `who-${w.id}`, w.driver)),
  ...WHY.map((w) => line("driver", `why-${w.id}`, w.driver)),
  line("narrator", "hours", LINES.hours),
];
