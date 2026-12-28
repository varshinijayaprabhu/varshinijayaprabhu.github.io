// Every line pocket-sized Varshini says, with the file name its recording should have.
import { AQI_LINES } from "../aqi/script";
import { CAMPUS_LINES } from "../campus/script";
import { CARBON_LINES } from "../carbon/script";
import { DATAGUARD_LINES } from "../dataguard/script";
import { FORECAST_LINES } from "../forecast/script";
import { CAST_LINES, LINES } from "../intro/script";
import { MINDSAFE_LINES } from "../mindsafe/script";
import { FRAMES, HELLO } from "../stairs/frames";
import { RIDE_LINES } from "../ride/script";
import { SPACE_LINES } from "../space/script";
import { stops } from "./stops";
import { SUMMARY } from "./summary";

const number = (i) => String(i + 1).padStart(2, "0");

export const VOICE_LINES = [
  { id: "00-hello", text: LINES.guideHello, where: "Meeting the visitor at home" },
  { id: "00-next", text: LINES.guideNext(true), where: "After they finish your little book" },
  { id: "00-next-later", text: LINES.guideNext(false), where: "If they skip your little book" },
  { id: "00-stairs", text: HELLO, where: "At the foot of the stairs" },
  ...CAST_LINES,
  ...FRAMES.map((f) => ({ id: `00-stairs-${number(f.n - 1)}-${f.id}`, text: f.line, where: `On the stairs: ${f.short}` })),
  ...RIDE_LINES,
  ...SPACE_LINES,
  ...CARBON_LINES,
  ...FORECAST_LINES,
  ...AQI_LINES,
  ...MINDSAFE_LINES,
  ...DATAGUARD_LINES,
  ...CAMPUS_LINES,
  { id: "01-room-arriving", text: stops[0].arriving, where: "Her room" },
  ...SUMMARY.map((text, n) => ({ id: `01-room-summary-${n + 1}`, text, where: "My professional summary" })),
];
