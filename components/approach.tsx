import { steps } from "@/lib/content";

export function Approach() {
  return (
    <section className="section section--alt" id="practice">
      <div className="wrap section__grid">
        <div className="section__aside reveal">
          <p className="eyebrow">04 — Approach</p>
          <h2>How I like to work</h2>
          <p className="section__sub">Four habits that have saved me more time than any tool.</p>
        </div>

        <ol className="steps reveal">
          {steps.map((step) => (
            <li key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
