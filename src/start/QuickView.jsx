// QuickView.jsx: everything a recruiter needs, on one short page.
import { certifications, education, personalInfo, projects, publications } from "../data";
import { STRENGTHS, SUMMARY, WORK, inShort } from "./facts";
import "./start.css";

const away = { target: "_blank", rel: "noopener noreferrer" };

export default function QuickView({ onStory }) {
  return (
    <div className="q-root">
      <aside>
        <div className="q-me">
          <h1>{personalInfo.name}</h1>
          <p>Full stack, data engineering and machine learning</p>
          <nav aria-label="Contact">
            <a href={personalInfo.resume} {...away}>
              Resume
            </a>
            <a href={`mailto:${personalInfo.email}`}>Email</a>
            <a href={personalInfo.linkedin} {...away}>
              LinkedIn
            </a>
            <a href={personalInfo.github} {...away}>
              GitHub
            </a>
          </nav>
          <div className="q-other">
            <p>Have a little more time?</p>
            <button onClick={onStory}>Live my story in 3D</button>
            <a href="#simple">My full portfolio page</a>
          </div>
        </div>
      </aside>
      <main>
        <section>
          <h2>Professional summary</h2>
          {SUMMARY.map((t) => (
            <p key={t}>{t}</p>
          ))}
          <dl className="q-skills">
            {STRENGTHS.map(([name, tools]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{tools}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section>
          <h2>Experience</h2>
          {WORK.map((w) => (
            <article key={w.company}>
              <h3>
                {w.role}, {w.company}
              </h3>
              <small>{w.when}</small>
              <ul>
                {w.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </article>
          ))}
        </section>
        <section>
          <h2>Projects</h2>
          <ul className="q-projects">
            {projects.map((p) => (
              <li key={p.title}>
                <h3>{p.title}</h3>
                <p>{inShort[p.title] || p.category}</p>
                <span>
                  {p.demo && p.demo !== "#" && (
                    <a href={p.demo} {...away}>
                      Live<span className="q-sr"> page of {p.title}</span>
                    </a>
                  )}
                  <a href={p.github} {...away}>
                    Code<span className="q-sr"> of {p.title}</span>
                  </a>
                </span>
              </li>
            ))}
          </ul>
        </section>
        <section className="q-pair">
          <div>
            <h2>Education</h2>
            {education.map((e) => (
              <article key={e.institution}>
                <h3>{e.degree}</h3>
                <p>{e.institution}</p>
                <small>{[e.duration, ...e.grade.split("\n")].filter(Boolean).join(", ")}</small>
              </article>
            ))}
          </div>
          <div>
            <h2>Research and certificates</h2>
            <ul>
              {publications.map((p) => (
                <li key={p.title}>
                  {p.title} <small>({p.status})</small>
                </li>
              ))}
            </ul>
            <p>
              {certifications.length} certificates, from Java and machine learning to hackathons. <a href="#certifications">See them all</a>
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
