// The certificates on the staircase: paper presentations and awards, oldest first, and what pocket-sized Varshini says at each one.
import { certifications } from "../data";

// `n` is the number in the name of its recording.
const at = (n, id, image, short, line) => {
  const c = certifications.find((x) => x.image.includes(image));
  return { n, id, line, short, image: c.image, title: c.fullName, issuer: c.issuer, date: c.date };
};

export const FRAMES = [
  at(2, "krupadecon", "KRUPADECON", "KrupaDecon 2023", "July 2023. I presented my paper on smart home security at KrupaDecon."),
  at(3, "cloud9", "/CC.", "Outstanding Cloud 9 Collaborator", "2024, from my BCA days. My college gave me the title Outstanding Cloud 9 Collaborator."),
  at(4, "teamplayer", "/TP.", "Outstanding Teamplayer", "And in the same year, they gave me this one too: Outstanding Teamplayer!"),
  at(8, "ieee", "IEEE", "IEEE ICCCNT 2025", "July 2025. I presented my weather forecasting paper virtually, at an international IEEE conference."),
  at(13, "ijarety", "IJARETY", "Published in IJARETY", "Keep coming, we're almost there! In March 2026, my air quality paper was published in this journal."),
];

export const HELLO = "My room is up these stairs, and I've hung my certificates all along the way. Come on, follow me!";
