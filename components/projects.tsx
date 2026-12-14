import { projects } from "@/lib/content";

export function Projects() {
  return (
    <section className="section" id="projects">
      <div className="wrap">
        <div className="section__head reveal">
          <p className="eyebrow">03 — Projects</p>
          <h2>Work I can talk about</h2>
          <p className="section__sub">
            Described generically on purpose — the interesting parts are the engineering, not the employer.
          </p>
        </div>

        <div className="cards cards--projects">
          {projects.map((project) => (
            <article className="card card--project reveal" key={project.title}>
              <header>
                <h3>{project.title}</h3>
                <p className="card__kicker">{project.kicker}</p>
              </header>
              <p>{project.body}</p>
              <ul className="tags tags--sm">
                {project.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              {project.link ? (
                <p className="card__link">
                  <a href={project.link.href} target="_blank" rel="noopener noreferrer">
                    {project.link.label} <span aria-hidden="true">↗</span>
                  </a>
                </p>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
