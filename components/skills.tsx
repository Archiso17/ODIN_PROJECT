import { skillGroups } from "@/lib/content";
import { Icon } from "@/components/icons";

export function Skills() {
  return (
    <section className="section section--alt" id="skills">
      <div className="wrap">
        <div className="section__head reveal">
          <p className="eyebrow">02 — Skills</p>
          <h2>What I actually work with</h2>
          <p className="section__sub">Grouped the way the job is grouped, not the way a résumé is padded.</p>
        </div>

        <div className="cards cards--skills">
          {skillGroups.map((group) => (
            <article className="card reveal" key={group.title}>
              <h3>
                <span className="card__icon">
                  <Icon name={group.icon} />
                </span>
                {group.title}
              </h3>
              <ul className="tags">
                {group.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              <p className="card__note">{group.note}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
