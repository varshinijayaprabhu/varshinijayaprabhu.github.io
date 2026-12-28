// Facts from Varshini's own code for AQI Insight: the score tables, the levels and the advice her app gives.
// It uses the score tables of the United States EPA. The highest of the six scores becomes the AQI.
export const TABLES = {
  pm25: { name: "PM2.5", say: "Fine dust", unit: "µg/m³", rows: [[0, 12, 0, 50], [12.1, 35.4, 51, 100], [35.5, 55.4, 101, 150], [55.5, 150.4, 151, 200], [150.5, 250.4, 201, 300], [250.5, 350.4, 301, 400], [350.5, 500.4, 401, 500]] },
  pm10: { name: "PM10", say: "Coarse dust", unit: "µg/m³", rows: [[0, 54, 0, 50], [55, 154, 51, 100], [155, 254, 101, 150], [255, 354, 151, 200], [355, 424, 201, 300], [425, 504, 301, 400], [505, 604, 401, 500]] },
  no2: { name: "NO₂", say: "Nitrogen dioxide", unit: "", rows: [[0, 53, 0, 50], [54, 100, 51, 100], [101, 360, 101, 150], [361, 649, 151, 200], [650, 1249, 201, 300]] },
  so2: { name: "SO₂", say: "Sulphur dioxide", unit: "", rows: [[0, 35, 0, 50], [36, 75, 51, 100], [76, 185, 101, 150], [186, 304, 151, 200], [305, 604, 201, 300]] },
  o3: { name: "O₃", say: "Ozone", unit: "", rows: [[0, 54, 0, 50], [55, 70, 51, 100], [71, 85, 101, 150], [86, 105, 151, 200], [106, 200, 201, 300]] },
  co: { name: "CO", say: "Carbon monoxide", unit: "", rows: [[0, 4.4, 0, 50], [4.5, 9.4, 51, 100], [9.5, 12.4, 101, 150], [12.5, 15.4, 151, 200], [15.5, 30.4, 201, 300]] },
};
export const SIX = Object.keys(TABLES);
export function score(id, amount) {
  const row = TABLES[id].rows.find(([lo, hi]) => amount >= lo && amount <= hi);
  return row ? Math.trunc(((row[3] - row[2]) / (row[1] - row[0])) * (amount - row[0]) + row[2]) : 500;
}
// The levels of her app, best first, each with one piece of the advice it gives.
export const LEVELS = [
  { name: "Good", range: "0 to 50", color: "#23b765", advice: "Enjoy outdoor exercise" },
  { name: "Moderate", range: "51 to 100", color: "#e8b90c", advice: "Limit long outdoor exercise" },
  { name: "Sensitive groups", range: "101 to 150", color: "#f58227", advice: "Wear an N95 mask outdoors" },
  { name: "Unhealthy", range: "151 to 200", color: "#e23b36", advice: "Avoid outdoor exercise" },
  { name: "Very unhealthy", range: "201 to 300", color: "#8a45ad", advice: "Keep the windows closed" },
  { name: "Hazardous", range: "above 300", color: "#7e1133", advice: "Stay indoors at all times" },
];
export const levelOf = (aqi) => (aqi <= 50 ? 0 : aqi <= 100 ? 1 : aqi <= 150 ? 2 : aqi <= 200 ? 3 : aqi <= 300 ? 4 : 5);
// Made-up readings, only to show how the score works. They are not measurements of any place.
export const EXAMPLE = { pm25: 45, pm10: 80, no2: 40, so2: 12, o3: 48, co: 1.2 };
// The square map of India her app reads twice a day: every whole degree from 6 to 38 north and 68 to 98 east.
export const GRID = { south: 6, north: 38, west: 68, east: 98, points: 33 * 31 };
