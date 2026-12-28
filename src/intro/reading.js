// What the short book and the newspapers say. The facts come from ../data.js and from Varshini's own account of her internships.
import { certifications, personalInfo, skills } from "../data";

export const BOOK = {
  intro: [
    "Varshini J is a software developer who works across full stack development, data engineering and machine learning.",
    "She builds complete applications, from the screen to the database. She prepares data on cloud platforms such as Microsoft Fabric, and she trains models that turn data into answers.",
    "In 2026 she led a project team at Gesix Solutions, then joined Bandhan Technologies for six months of data platform and cloud migration work.",
    "What drives her is building reliable, useful systems, and learning new technology as it grows.",
  ],
  studies: [
    ["2024 – 2026", "Master of Computer Applications", "CMR Institute of Technology. CGPA 9.36"],
    ["2021 – 2024", "Bachelor of Computer Applications", "Krupanidhi Degree College. CGPA 9.16"],
    ["2021", "Pre-university", "Ujjval Vidyalaya"],
    ["2019", "School", "Ujjval Vidyalaya"],
  ],
  training: [
    "In May and June 2024 Varshini took a short-term machine learning training at Prinston Smart Engineers, as the internship course of her BCA.",
    "She learned the whole path of a machine learning project: collecting data, cleaning it, exploring it, choosing features, training models and putting the result to use.",
    "Her problem statement was Carbon Pulse. She studied engine and fuel consumption data, compared regression models, and connected the best one to a web application that predicts a vehicle’s carbon dioxide emissions.",
  ],
  gesix: [
    "She started at Gesix on 2 February 2026 as a GeoAI Full Stack Intern, through the VTU portal. The internship was hybrid, with evaluations in person.",
    "Round one was a portfolio in React, tuned with Lighthouse until it performed well.",
    "Round two was a team project, and she led the team. They built the Data Quality and Trustability framework: it takes data from different sources, checks it in seven categories, cleans it and gives a clear report.",
    "It is live today as DataGuard.",
  ],
  bandhan: [
    "Presenting that project won her a place at Bandhan Technologies, formerly Genisys. She worked there from 6 April to 6 October 2026, in the Microsoft Practice team.",
    "First came a data platform for AI on Microsoft Fabric, with bronze, silver and gold layers, a semantic model, a dashboard and an AI agent.",
    "Then came the Synapse to Fabric migration, where she worked on a full stack application that plans the move and carries it out.",
  ],
  projects: [
    ["Carbon Pulse", "Predicts a vehicle’s carbon dioxide emissions. She compared several regression models on real engine and fuel data, and the best one runs in a web app."],
    ["ForecastIQ", "Predicts rain, temperature and weather type from 14 readings, including air quality. It is live, explains its data with charts and gives a PDF report."],
    ["AQI Insight", "Shows air quality across India, with maps, trends and health advice for each level. The paper on it is published, and the work goes on."],
    ["MindSafe", "A browser extension that blocks harmful messages, with an assistant that offers emotional support. She built it for the GATEWAYS 2025 hackathon."],
    ["DataGuard", "Takes data from files, APIs and web pages, scores it in seven ways, repairs what it can and explains the rest. Built by the team she led at Gesix."],
  ],
  skills: [
    ["Data platforms", "Microsoft Fabric, Azure Synapse, Power BI, medallion architecture, semantic models"],
    ...[...new Set(skills.map((s) => s.category))].map((c) => [
      c,
      skills
        .filter((s) => s.category === c)
        .map((s) => s.name)
        .join(", "),
    ]),
  ],
  research: [
    ["Smart home security", "Published. A review of how IoT, deep learning and blockchain can protect a home together. It looks at the weak points of today’s central systems, and suggests a decentralised design. Presented at KrupaDecon 2023."],
    ["Rain and temperature forecasting", "Publication in progress. It compares five machine learning models on Indian weather and air quality data. Extra Trees made the smallest errors, XGBoost and LightGBM passed 97% in classification, and pollutants such as PM2.5 turned out to matter. Presented virtually at ICCCNT 2025, held at IIT Indore."],
    ["AQI-Insight", "Published in IJARETY, 2026. A local air pollution system that works out the air quality index from six pollutants, shows it on a live map with its history, and keeps an answer ready even when a data source fails."],
  ],
  certificates: certifications.map((c) => [c.date, c.fullName.split(/ - |:/)[0], c.issuer]),
  links: [
    ["Full resume", personalInfo.resume],
    ["Email", `mailto:${personalInfo.email}`],
    ["GitHub", personalInfo.github],
    ["LinkedIn", personalInfo.linkedin],
    ["Professional portfolio", "/#simple"],
  ],
};

const cert = (file, text) => [`/world/${file}.webp`, text];

// Three newspapers: two for her degrees, one for her internships. Every picture is a certificate.
export const PAPERS = [
  {
    id: "bca",
    label: "BCA",
    years: "2021 to 2024",
    title: "The BCA years",
    pages: [
      {
        title: "Varshini completes her BCA with 9.16",
        lead: "From 2021 to 2024 she studied for her Bachelor of Computer Applications at Krupanidhi Degree College, under Bengaluru North University. Marks were only half of the story: she also presented research, collected certificates and helped to run the IT club.",
        image: cert("DCA", "Her Diploma in Computer Applications, grade A+"),
        items: [["October 2021", "An A+ to begin with", "She completed a Diploma in Computer Applications at Softech Computer Education Center, with the top grade."]],
      },
      {
        title: "Research on safer homes",
        lead: "On 21 July 2023 she presented “Smart Home Security Using IoT” at KrupaDecon 2023, her college’s international conference. The review explains how connected devices, deep learning and blockchain can guard a home together, and it was later published.",
        image: cert("KRUPADECON", "Her KrupaDecon 2023 certificate"),
        items: [],
      },
      {
        title: "First in debate, and a friend of every team",
        lead: "Outside the classroom Varshini was hard to miss. She volunteered for many IT club events, took part in college activities, and was awarded first in debate. When her batch finished, the college gave her two titles.",
        image: cert("TP", "Outstanding Teamplayer, BCA batch 2021 to 2024"),
        more: cert("CC", "Outstanding Cloud 9 Collaborator, BCA batch 2021 to 2024"),
        items: [],
      },
      {
        title: "A first taste of machine learning",
        lead: "In May and June 2024 she took a short-term machine learning training at Prinston Smart Engineers, for her BCA internship course. There she built Carbon Pulse, which predicts the carbon dioxide emissions of a vehicle.",
        image: cert("PRINSTON", "Her training certificate"),
        items: [
          ["The data", "Engines and fuel", "She explored real engine and fuel consumption data, and prepared the features that matter."],
          ["The result", "From model to web app", "She compared regression models and connected the best one to a working web application."],
        ],
      },
    ],
  },
  {
    id: "mca",
    label: "MCA",
    years: "2024 to 2026",
    title: "The MCA years",
    pages: [
      {
        title: "Varshini completes her MCA with 9.36",
        lead: "From 2024 to 2026 she studied for her Master of Computer Applications at CMR Institute of Technology, under Visvesvaraya Technological University. Research, courses and hackathons filled the time between classes.",
        image: cert("IEEE ICCCNT 2025", "Her ICCCNT 2025 presentation certificate"),
        items: [["July 2025", "Weather research at ICCCNT", "She virtually presented her paper on rain and temperature forecasting at the 16th ICCCNT conference, held at IIT Indore."]],
      },
      {
        title: "Three courses in one year",
        lead: "In 2025 she finished a 61.5-hour Java course in March, Machine Learning with Python on Infosys Springboard in June, and freeCodeCamp’s Front End Development Libraries in August, which stands for about 300 hours of work.",
        image: cert("JAVA", "Java Programming, 61.5 hours"),
        more: cert("FRONTEND", "Front End Development Libraries, about 300 hours"),
        items: [],
      },
      {
        title: "Hackathon after hackathon",
        lead: "In September 2025 she built MindSafe at the GATEWAYS 2025 hackathon at Christ University. In November she joined Stackathon, the full stack hackathon of the Department of Computer Applications at CMRIT.",
        image: cert("GATEWAYS", "GATEWAYS 2025, where MindSafe was built"),
        more: cert("STACKATHON", "Stackathon 2025 at CMRIT"),
        items: [
          ["2025", "An idea for ISRO’s hackathon", "She submitted AQI-Insight to the Bharatiya Antariksh Hackathon."],
          ["2026", "AI-WebForge", "Organised by Amity School of Engineering and Technology."],
          ["2026", "ByteBattle", "A coding showdown organised by InfoTechiezz."],
        ],
      },
      {
        title: "Her air quality research is published",
        lead: "In the March and April 2026 issue, the journal IJARETY published “AQI-Insight: Hyperlocal Air Pollution Monitoring and Advisory System”. The system reads six pollutants, works out the air quality index, and gives people clear health advice.",
        image: cert("IJARETY", "Her certificate of publication"),
        items: [],
      },
    ],
  },
  {
    id: "work",
    label: "2026",
    years: "Internships",
    title: "Two internships, one big year",
    pages: [
      {
        title: "Varshini starts at Gesix Solutions",
        lead: "On 2 February 2026 she began a 90-day internship as a GeoAI Full Stack Intern, found through the VTU portal. It was hybrid: work from home, with evaluations in person where the progress of the product was checked.",
        image: cert("GESIX Internship completion certificate", "Her Gesix completion certificate"),
        items: [
          ["Round one", "A portfolio that had to be fast", "She built a portfolio in React and used Lighthouse to improve its performance. It gave her hands-on front end experience."],
          ["Round two", "A team to lead", "The interns were grouped into projects, and she led the team for Data Quality and Trustability."],
        ],
      },
      {
        title: "Data you can trust",
        lead: "The problem came from Gesix: data arrives from many different places, and it must be refined before it can be used. Her team built an application that takes the data in, checks it in seven categories, cleans it and gives a clear output.",
        items: [
          ["The seven checks", "What is measured", "Completeness, accuracy, validity, consistency, uniqueness, integrity and lineage."],
          ["Where to find it", "On GitHub and Hugging Face", "The code is public, and the application is live under the name DataGuard."],
          ["What came next", "A presentation that opened a door", "About twenty interns from different teams presented their work to Genisys, now Bandhan Technologies. Varshini was selected for the next internship."],
        ],
      },
      {
        title: "Six months at Bandhan Technologies",
        lead: "From 6 April to 6 October 2026 she worked in the Software Department of Bandhan Technologies, formerly Genisys Information Systems, in the Microsoft Practice team at Whitefield, Bengaluru.",
        image: cert("BANDHAN", "Her Bandhan completion certificate"),
        items: [["In their words", "Professional and sincere", "The company’s letter notes her professionalism, sincerity, positive attitude and keen interest in learning."]],
      },
      {
        title: "Project one: a data platform for AI",
        lead: "The goal was to make data ready for AI. On Microsoft Fabric, data was extracted, loaded and transformed in the medallion architecture, which has three layers.",
        items: [
          ["Bronze", "Everything, as it is", "Raw data from APIs, web scraping and cloud platforms is kept together in one place."],
          ["Silver", "Refined", "Names are made proper, repeats are removed, and missing values are filled from related attributes instead of being deleted."],
          ["Gold", "Ready to use", "The data is in the shape that is needed. A star schema with fact and dimension tables feeds a semantic model."],
          ["On top", "A dashboard and an AI agent", "Both work from the semantic model, and the Fabric agent is also connected to Power BI."],
        ],
      },
      {
        title: "Project two: from Synapse to Fabric",
        lead: "Many companies run their data on Azure Synapse and want to move to Microsoft Fabric. Varshini worked on a full stack application that plans this migration and carries it out.",
        items: [
          ["Two skills at once", "Developer and data engineer", "The application needed full stack work, and the migration needed the data engineering she had learned in project one."],
          ["Good company", "Guided by mentors", "She was trained by different managers along the way."],
        ],
      },
    ],
  },
];
