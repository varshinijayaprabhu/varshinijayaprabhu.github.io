// The short version of Varshini's work, for the quick view and the little book.
export const SUMMARY = [
  "Software developer with hands-on experience in full stack development, data engineering and machine learning, and a Master of Computer Applications (CGPA 9.36).",
  "In two internships I led a data quality project team, built on Microsoft Fabric with medallion architecture and semantic models, and worked on a full stack application for Synapse to Fabric migration.",
  "I enjoy growing technologies such as AI agents and modern data platforms, and I am looking to build reliable products with them.",
];

export const STRENGTHS = [
  ["Full stack", "React, Node.js, Express, FastAPI, Flask, PostgreSQL, REST APIs"],
  ["Data engineering", "Microsoft Fabric, Azure Synapse, Power BI, ELT pipelines, medallion architecture, star schema, semantic models"],
  ["Machine learning", "Python, scikit-learn, XGBoost, LightGBM, pandas, SHAP, Streamlit"],
];

export const WORK = [
  {
    company: "Bandhan Technologies",
    role: "Software Development Intern",
    when: "6 April to 6 October 2026, Microsoft Practice team, Bengaluru",
    points: [
      "Data platform for AI on Microsoft Fabric: brought in data from APIs and web scraping, and refined it through bronze, silver and gold layers.",
      "Designed fact and dimension tables in a star schema, then helped build the semantic model, a dashboard, and a Fabric AI agent connected to Power BI.",
      "Worked on a full stack application that plans and carries out migration from Azure Synapse to Microsoft Fabric.",
    ],
  },
  {
    company: "Gesix Solutions",
    role: "GeoAI Full Stack Intern",
    when: "2 February to 4 May 2026, hybrid",
    points: [
      "Led the team that built the Data Quality and Trustability framework, now live as DataGuard.",
      "It takes data from different sources, checks it in seven categories, cleans it and gives a clear report.",
      "Built and tuned a React portfolio in the first round, using Lighthouse to improve its performance.",
    ],
  },
];

export const inShort = {
  "Carbon Pulse": "Predicts a vehicle's CO₂ emissions with machine learning.",
  ForecastIQ: "Predicts rain, temperature and weather type from weather and air quality readings.",
  "AQI Insight": "Shows air quality across India, with trends and health advice.",
  MindSafe: "A browser extension and assistant that block harmful messages and offer support.",
  DataGuard: "Checks, cleans and scores data from files, APIs and web pages.",
};
