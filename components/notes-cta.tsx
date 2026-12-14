import { profile } from "@/lib/content";

export function NotesCta() {
  return (
    <section className="section" id="notes">
      <div className="wrap">
        <div className="callout reveal">
          <div>
            <p className="eyebrow">05 — Notes</p>
            <h2>Two hundred notes, no secrets</h2>
            <p className="section__sub">
              Jenkins failures, IIS and SQL Server oddities, Linux service mysteries, PowerShell
              one-liners — written up as I hit them, cleaned of anything confidential, and published
              for anyone who lands on the same error at midnight.
            </p>
          </div>
          <a className="btn btn--primary" href={profile.notes} target="_blank" rel="noopener noreferrer">
            Open the knowledge base <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
