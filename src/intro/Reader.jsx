// Reader.jsx: the open book and the newspapers, as real, readable text.
import { useEffect, useRef, useState } from "react";
import { BOOK, PAPERS } from "./reading";
import { EARLIER_SITE, resumeFile, resumePages } from "./links";
import "./reading.css";

const outside = (href) => (href.startsWith("mailto:") ? {} : { target: "_blank", rel: "noopener noreferrer" });

function Entries({ rows }) {
  return (
    <ul className="b-list">
      {rows.map(([when, what, text]) => (
        <li key={when + what}>
          <small>{when}</small>
          <b>{what}</b>
          {text && <span>{text}</span>}
        </li>
      ))}
    </ul>
  );
}

function Pairs({ rows, tight }) {
  return (
    <ul className={`b-list ${tight ? "tight" : ""}`}>
      {rows.map(([name, text]) => (
        <li key={name}>
          <b>{name}</b>
          <span>{text}</span>
        </li>
      ))}
    </ul>
  );
}

function Earned({ rows }) {
  return (
    <ul className="b-earned">
      {rows.map(([when, what, who]) => (
        <li key={what + who}>
          <b>{what}</b>
          <span>
            {who}, {when}
          </span>
        </li>
      ))}
    </ul>
  );
}

const Texts = ({ list }) => list.map((t) => <p key={t}>{t}</p>);

const PAGES = [
  ["Meet Varshini", <Texts key="e" list={BOOK.intro} />],
  ["What she studied", <Entries key="e" rows={BOOK.studies} />],
  ["Her first training", <Texts key="e" list={BOOK.training} />],
  ["Gesix Solutions", <Texts key="e" list={BOOK.gesix} />],
  ["Bandhan Technologies", <Texts key="e" list={BOOK.bandhan} />],
  ["What she built", <Pairs key="e" rows={BOOK.projects.slice(0, 3)} />],
  ["What she built next", <Pairs key="e" rows={BOOK.projects.slice(3)} />],
  ["What she works with", <Pairs key="e" rows={BOOK.skills} tight />],
  ["What she researched", <Pairs key="e" rows={BOOK.research} />],
  [`What she earned: ${BOOK.certificates.length} certificates`, <Earned key="e" rows={BOOK.certificates.slice(0, 9)} />],
  ["…and there is more", <Earned key="e" rows={BOOK.certificates.slice(9)} />],
  [
    "That’s her, in short",
    <div key="e">
      <p>There is much more to see. If you’d like the details on paper, or want to say hello:</p>
      <p className="b-links">
        {BOOK.links.map(([label, href]) => (
          <a key={label} href={href} {...outside(href)}>
            {label}
          </a>
        ))}
      </p>
    </div>,
  ],
];

function Page({ n }) {
  const [title, body] = PAGES[n];
  return (
    <>
      <h2>{title}</h2>
      {body}
      <span className="b-num">{n + 1}</span>
    </>
  );
}

function Cover() {
  return (
    <div className="b-cover">
      <strong>Varshini</strong>
      <span>in short</span>
    </div>
  );
}

// On wide screens leaves turn like a real book; on narrow ones it shows a page at a time.
function Book({ onClose, onDone }) {
  const [narrow, setNarrow] = useState(() => matchMedia("(max-width: 760px)").matches);
  const [turned, setTurned] = useState(0);
  const [page, setPage] = useState(0);
  const leaves = PAGES.length / 2 + 1;

  useEffect(() => {
    const q = matchMedia("(max-width: 760px)");
    const change = () => setNarrow(q.matches);
    q.addEventListener("change", change);
    const open = setTimeout(() => setTurned((t) => t || 1), 450);
    return () => {
      q.removeEventListener("change", change);
      clearTimeout(open);
    };
  }, []);

  const first = narrow ? page === 0 : turned <= 1;
  const last = narrow ? page === PAGES.length - 1 : turned === leaves - 1;
  const move = (d) => {
    if (narrow ? (d < 0 ? first : last) : d < 0 ? first : last) return;
    if (narrow) {
      setPage(page + d);
      setTurned(Math.floor((page + d + 1) / 2) || 1);
    } else {
      setTurned(turned + d);
      setPage((turned + d) * 2 - 2);
    }
  };
  const keys = (e) => {
    if (e.key === "ArrowRight") move(1);
    if (e.key === "ArrowLeft") move(-1);
  };

  return (
    <div className="b-wrap" onKeyDown={keys}>
      {narrow ? (
        <div className="b-single" key={page}>
          <Page n={page} />
        </div>
      ) : (
        <div className="b-book">
          {Array.from({ length: leaves }, (_, i) => {
            const flipped = i < turned;
            return (
              <div
                key={i}
                className={`b-leaf ${flipped ? "flipped" : ""}`}
                style={{ zIndex: flipped ? i + 1 : leaves - i }}
              >
                <div className="b-face front" inert={turned !== i}>
                  {i === 0 ? <Cover /> : <Page n={i * 2 - 1} />}
                </div>
                <div className="b-face back" inert={turned !== i + 1}>
                  {i < leaves - 1 && <Page n={i * 2} />}
                </div>
              </div>
            );
          })}
        </div>
      )}
      <div className="i-row r-bar">
        <button className="i-btn soft" disabled={first} onClick={() => move(-1)}>
          Previous page
        </button>
        {!last && (
          <button className="i-btn" onClick={() => move(1)}>
            Next page
          </button>
        )}
        <button className={`i-btn ${last ? "" : "soft"}`} onClick={onDone}>
          I finished reading
        </button>
        <button className="i-btn soft" onClick={onClose}>
          Put it back
        </button>
      </div>
    </div>
  );
}

function Newspaper({ id, onClose }) {
  const [paper, setPaper] = useState(() => PAPERS.findIndex((p) => p.id === id));
  const [page, setPage] = useState(0);
  const p = PAPERS[paper];
  const { title, lead, image, more, items } = p.pages[page];
  const pick = (i) => {
    setPaper(i);
    setPage(0);
  };
  return (
    <div className="n-wrap">
      <div className="n-tabs" role="group" aria-label="Choose a newspaper">
        {PAPERS.map((q, i) => (
          <button key={q.id} aria-pressed={i === paper} onClick={() => pick(i)}>
            {q.id === "work" ? "Internships" : q.label}
          </button>
        ))}
      </div>
      <article className="n-paper" key={p.id + page} tabIndex={0} aria-label={title}>
        <header>
          <strong>The Varshini Times</strong>
          <span>
            {p.label} <small>{p.years}</small>
          </span>
        </header>
        <h2>{title}</h2>
        <div className={`n-top ${image ? "" : "alone"}`}>
          <p>{lead}</p>
          {[image, more].filter(Boolean).map(([src, text]) => (
            <figure key={src}>
              <a href={encodeURI(src)} target="_blank" rel="noopener noreferrer" title="Open it larger">
                <img src={encodeURI(src)} alt={text} />
              </a>
              <figcaption>{text}</figcaption>
            </figure>
          ))}
        </div>
        {items.length > 0 && (
          <div className="n-items">
            {items.map(([when, head, text]) => (
              <section key={head}>
                <small>{when}</small>
                <h3>{head}</h3>
                <p>{text}</p>
              </section>
            ))}
          </div>
        )}
        <footer>
          Page {page + 1} of {p.pages.length}
        </footer>
      </article>
      <div className="i-row r-bar">
        <button className="i-btn soft" disabled={page === 0} onClick={() => setPage(page - 1)}>
          Previous page
        </button>
        <button className="i-btn" disabled={page === p.pages.length - 1} onClick={() => setPage(page + 1)}>
          Next page
        </button>
        <button className="i-btn soft" onClick={onClose}>
          Put it down
        </button>
      </div>
    </div>
  );
}

function Resume({ onClose }) {
  return (
    <div className="n-wrap">
      <div className="e-letter" tabIndex={0} role="group" aria-label="Varshini’s resume, two pages">
        {resumePages.map((src, i) => (
          <img key={src} src={src} width="1700" height="2200" alt={`Page ${i + 1} of the resume. The PDF has the same text.`} />
        ))}
      </div>
      <div className="i-row r-bar">
        <button className="i-btn" onClick={onClose}>
          Close the envelope
        </button>
        <a className="i-btn soft" href={resumeFile} download="Varshini_J_Resume.pdf">
          Download again
        </a>
      </div>
    </div>
  );
}

function Tablet({ onClose }) {
  return (
    <div className="n-wrap">
      <div className="d-tablet">
        <p>Opening Varshini’s earlier portfolio…</p>
        <iframe src={EARLIER_SITE} title="Varshini’s earlier portfolio, live" />
      </div>
      <div className="i-row r-bar">
        <button className="i-btn" onClick={onClose}>
          Put the tablet down
        </button>
        <a className="i-btn soft" href={EARLIER_SITE} target="_blank" rel="noopener noreferrer">
          Open in a new tab
        </a>
      </div>
    </div>
  );
}

const LABELS = {
  book: "Varshini in short, a small book",
  resume: "Varshini’s resume",
  tablet: "Varshini’s earlier portfolio",
};

export default function Reader({ item, onClose, onDone, onPage }) {
  const ref = useRef(null);
  useEffect(() => {
    const d = ref.current;
    if (!d.open) d.showModal();
    return () => d.close();
  }, []);
  return (
    <dialog
      ref={ref}
      className="r-dialog"
      aria-label={LABELS[item] || "The Varshini Times"}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => /page|year/.test(e.target.textContent) && e.target.tagName === "BUTTON" && onPage()}
    >
      {item === "book" && <Book onClose={onClose} onDone={onDone} />}
      {item === "resume" && <Resume onClose={onClose} />}
      {item === "tablet" && <Tablet onClose={onClose} />}
      {!LABELS[item] && <Newspaper id={item} onClose={onClose} />}
    </dialog>
  );
}
