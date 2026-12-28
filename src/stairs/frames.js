// The certificates on the staircase, oldest first, and what pocket-sized Varshini says at each one.
import { certifications } from "../data";

const at = (id, image, short, line) => {
  const c = certifications.find((x) => x.image.includes(image));
  return { id, line, short, image: c.image, title: c.fullName, issuer: c.issuer, date: c.date };
};

export const FRAMES = [
  at("dca", "DCA", "Diploma in Computer Applications", "Come closer! This is the very first one. In October 2021, I earned my Diploma in Computer Applications, with an A plus."),
  at("krupadecon", "KRUPADECON", "KrupaDecon 2023", "July 2023. I presented my paper on smart home security at KrupaDecon."),
  at("cloud9", "/CC.", "Outstanding Cloud 9 Collaborator", "2024, from my BCA days. My college gave me the title Outstanding Cloud 9 Collaborator."),
  at("teamplayer", "/TP.", "Outstanding Teamplayer", "And in the same year, they gave me this one too: Outstanding Teamplayer!"),
  at("prinston", "PRINSTON", "Machine Learning Training", "June 2024. A short-term machine learning training at Prinston Smart Engineers. It completed my BCA internship course."),
  at("java", "JAVA", "Java Programming", "Come, there's more! In March 2025, I finished a 61.5 hour Java course on Udemy."),
  at("ml", "/ML.", "Machine Learning with Python", "June 2025. Machine Learning with Python, from Infosys Springboard."),
  at("ieee", "IEEE", "IEEE ICCCNT 2025", "July 2025. I presented my weather forecasting paper virtually, at an international IEEE conference."),
  at("frontend", "FRONTEND", "Front End Development Libraries", "August 2025. This one is for Front End Development Libraries, from freeCodeCamp."),
  at("gateways", "GATEWAYS", "GATEWAYS 2025", "September 2025. The GATEWAYS hackathon at Christ University, where MindSafe was born."),
  at("stackathon", "STACKATHON", "STACKATHON 2025", "November 2025. A full stack hackathon at CMR Institute of Technology, the college where I studied."),
  at("isro", "ISRO", "Bharatiya Antariksh Hackathon", "This one is from 2025 too. I submitted my air quality idea to a hackathon by ISRO."),
  at("ijarety", "IJARETY", "Published in IJARETY", "Keep coming, we're almost there! In March 2026, my air quality paper was published in this journal."),
  at("webforge", "WebForge", "AI-WebForge 2026", "Also in 2026, I took part in AI WebForge, organised by Amity University."),
  at("bytebattle", "ByteBattle", "ByteBattle 2026", "ByteBattle 2026. That was a coding showdown, organised by InfoTechiezz."),
  at("gesix", "GESIX", "GeoAI Full Stack Internship", "In May 2026, I completed my 90 day internship at Gesix Solutions, as a GeoAI Full Stack Intern."),
  at("bandhan", "BANDHAN", "Software Internship", "And the last one! In October 2026, I completed my six month internship at Bandhan Technologies."),
];

export const HELLO = "My room is up these stairs, and I've hung my certificates all along the way. Come on, follow me!";
