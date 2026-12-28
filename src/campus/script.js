// What Varshini says from the black hole to her last college, and then back at home. The facts come from ../data.js.
export const FALL = {
  out: "Back in our little ship, and out into the galaxy again. So peaceful, isn't it?",
  pull: "Wait. Why are we moving? I didn't touch anything this time, I promise!",
  dragged: "It's the black hole! It's pulling us in! Hold on tight!",
};

export const CAMPUS = {
  inside: "Hello? Are you still with me? Good! So this is what the inside of a black hole looks like.",
  gift: "Look, something is floating towards us. It's a gift, for both of us!",
  copters: "Bamboo copters! One for me, and one for you. Just put it on your head, and you can fly.",
  door: "And an Anywhere Door! Say the name of a place, open it, and you are there. Let's keep it for later.",
  ready: "Ready? Three, two, one, fly!",
  sky: "We're flying! That is Whitefield down there, in Bengaluru. My studies began here. Help me find my school!",
  found: "There it is! The long name board, and the tall trees. Let's go down!",
  ujjval: "Welcome to Ujjval Vidyalaya! My school and my pre-university college, both in one place.",
  years: "I finished school here in 2019. Then I stayed on for pre-university, and completed it in 2021.",
  temple: "And right here, beside the courtyard, is our little Ganesha temple.",
  open: "Now, remember the Anywhere Door? My next stop was college. Door, take us to Krupanidhi!",
  krupanidhi: "One step, and we are here! This is Krupanidhi Degree College.",
  bca: "And this is the Degree Block! I did my Bachelor of Computer Applications here, from 2021 to 2024, with a CGPA of 9.16.",
  decon: "In 2023, at the college's own conference, KrupaDecon, I presented my paper on smart home security.",
  titles: "And my college gave me two titles: Outstanding Cloud 9 Collaborator, and Outstanding Teamplayer.",
  again: "Now, one more door! Take us to CMR Institute of Technology!",
  cmrit: "And here we are! CMR Institute of Technology, or CMRIT for short.",
  mca: "This is A Block, the home of the MCA department. I did my Master of Computer Applications here, from 2024 to 2026, with a CGPA of 9.36.",
  round: "The buildings go all the way around this big ground. Come, walk with me!",
  stackathon: "In November 2025, I took part in Stackathon, a full stack hackathon by the Department of Computer Applications.",
  end: "So that is where I studied. One school, two colleges, and one very useful door!",
};

export const HOME = {
  last: "One last door. This time, take us home!",
  welcome: "We are home! Welcome, and thank you for travelling all this way with me.",
  puppy: "And look who came running to see you again!",
  ask: "Before you go, may I ask you something? How was the journey? Your message will come straight to my email.",
  thanks: "Thank you so much! I can't wait to read it.",
  later: "No problem at all. I am just happy that you came!",
  gift: "And I can't let you go empty-handed. This is my resume, a little gift from me to you.",
  bye: "The Anywhere Door will take you back now. Goodbye, and see you again soon!",
};

// Added later, so the numbers of the older recordings stay the same.
export const MORE = {
  sections: "High school upstairs, and college downstairs! I did my pre-university right here, in the college section.",
};

const lines = [
  ...Object.entries(FALL).map(([id, text]) => [id, text, "Pulled into the black hole"]),
  ...Object.entries(CAMPUS).map(([id, text]) => [id, text, "The Anywhere Door journey"]),
  ...Object.entries(HOME).map(([id, text]) => [id, text, "Back at home"]),
  ...Object.entries(MORE).map(([id, text]) => [id, text, "The Anywhere Door journey"]),
];

export const CAMPUS_LINES = lines.map(([id, text, where], n) => ({
  id: `01-study-${String(n + 1).padStart(2, "0")}-${id}`,
  text,
  where,
}));
