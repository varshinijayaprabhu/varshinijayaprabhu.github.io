// Maps.jsx: the Bengaluru map she shows before the ride, and the small street map during it.
import { CITY, METRO, ROADS, ROUTE } from "./area";

const line = (a) => {
  let d = "";
  for (let i = 0; i < a.length; i += 2) d += `${i ? "L" : "M"}${Math.round(a[i])} ${Math.round(a[i + 1])}`;
  return d;
};
const STREETS = ROADS.map(([, ...a]) => line(a)).join("");
const ROUTE_LINE = line(ROUTE);
const METRO_LINE = METRO.map(line).join("");

export function CityMap() {
  const [x, y] = CITY.pin;
  return (
    <figure className="r-map">
      <svg viewBox={`0 0 ${CITY.w} ${CITY.h}`} role="img" aria-label="Map of Bengaluru with a pin at Bandhan Technologies, near ITPL Main Road in the east of the city">
        <path className="land" d={CITY.outline} />
        <path className="road" d={CITY.roads} />
        <path className="metro" d={CITY.metro} />
        <text x="168" y="205" className="city">
          Bengaluru
        </text>
        <g className="pin" transform={`translate(${x} ${y})`}>
          <circle r="13" className="ring" />
          <path d="M0 0C-5-8-11-13-11-21a11 11 0 1 1 22 0C11-13 5-8 0 0Z" />
          <circle cy="-21" r="4.4" className="eye" />
        </g>
      </svg>
      <figcaption>
        <p className="home">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 3 2.5 11.2l1.6 1.8L5.5 12v8.5h5V15h3v5.5h5V12l1.4 1 1.6-1.8Z" />
          </svg>
          <span>
            <b>Gesix Solutions</b>
            Hybrid, worked from home
          </span>
        </p>
        <p className="work">
          <svg viewBox="-12 -34 24 36" aria-hidden="true">
            <path d="M0 0C-5-8-11-13-11-21a11 11 0 1 1 22 0C11-13 5-8 0 0Z" />
          </svg>
          <span>
            <b>Bandhan Technologies</b>
            Tower C, Prestige Shantiniketan, near ITPL Main Road
          </span>
        </p>
        <Credit />
      </figcaption>
    </figure>
  );
}

function Credit() {
  return (
    <small>
      Map data ©{" "}
      <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">
        OpenStreetMap contributors
      </a>
    </small>
  );
}

// `dotRef` receives a function that moves the scooty and keeps it in the middle of the map.
export function StreetMap({ dotRef }) {
  const place = (svg) => {
    dotRef.current = svg
      ? (x, z, heading) => {
          svg.setAttribute("viewBox", `${(x - 190).toFixed(1)} ${(z - 150).toFixed(1)} 380 300`);
          svg.lastElementChild.setAttribute(
            "transform",
            `translate(${x.toFixed(1)} ${z.toFixed(1)}) rotate(${(180 - (heading * 180) / Math.PI).toFixed(1)})`,
          );
        }
      : null;
  };
  return (
    <div className="r-mini" aria-hidden="true">
      <svg ref={place} viewBox="-190 -150 380 300">
        <path className="street" d={STREETS} />
        <path className="metro" d={METRO_LINE} />
        <path className="way" d={ROUTE_LINE} />
        <g transform="translate(-7 4)">
          <circle r="17" className="goal" />
          <text className="c" y="7">
            C
          </text>
        </g>
        <path className="me" d="M0-19 13 13 0 6-13 13Z" />
      </svg>
      <Credit />
    </div>
  );
}
