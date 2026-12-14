import { contactLinks, profile } from "@/lib/content";

export function Contact() {
  return (
    <section className="section section--alt" id="contact">
      <div className="wrap section__grid">
        <div className="section__aside reveal">
          <p className="eyebrow">06 — Contact</p>
          <h2>Let’s talk infrastructure</h2>
          <p className="section__sub">
            Happy to compare notes on Windows automation, Jenkins pipelines, or a problem you’re
            stuck on. GitHub is the fastest way to reach me.
          </p>
        </div>

        <div className="reveal">
          <ul className="links">
            {contactLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} target="_blank" rel="noopener noreferrer">
                  <span className="links__label">{link.label}</span>
                  <span className="links__value">
                    {link.value} <span aria-hidden="true">↗</span>
                  </span>
                </a>
              </li>
            ))}
            <li>
              <span className="links__static">
                <span className="links__label">Based in</span>
                <span className="links__value">
                  {profile.location} · {profile.timezone}
                </span>
              </span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
