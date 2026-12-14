import { profile, stats } from "@/lib/content";

export function Hero() {
  return (
    <section className="hero">
      <div className="wrap hero__grid">
        <div className="hero__copy">
          <p className="eyebrow">
            <span className="pulse" aria-hidden="true" /> Systems &amp; DevOps · Kathmandu, Nepal
          </p>

          <h1 className="hero__title">
            Bikash
            <br />
            Kunwar
          </h1>

          <p className="hero__lead">
            I keep infrastructure boringly reliable. Windows Server and IIS estates, Linux
            application servers, and the CI/CD pipelines that ship to them — mostly PowerShell, a
            lot of patience, and a note for every fix.
          </p>

          <div className="hero__actions">
            <a className="btn btn--primary" href="#projects">
              See the work
            </a>
            <a className="btn btn--ghost" href={profile.notes} target="_blank" rel="noopener noreferrer">
              Read my notes <span aria-hidden="true">↗</span>
            </a>
          </div>

          <ul className="hero__meta">
            <li>
              <span className="mono">UTC+5:45</span> Asia/Kathmandu
            </li>
            <li>
              <span className="mono">open to</span> infrastructure &amp; platform work
            </li>
          </ul>
        </div>

        <div className="terminal" aria-hidden="true">
          <div className="terminal__bar">
            <span className="terminal__dot" />
            <span className="terminal__dot" />
            <span className="terminal__dot" />
            <span className="terminal__title">bikash@kathmandu — ~/work</span>
          </div>
          <pre className="terminal__body">
            <span className="t-prompt">bikash@kathmandu</span>
            <span className="t-dim">:</span>
            <span className="t-path">~/work</span>
            <span className="t-dim">$</span> whoami{"\n"}
            <span className="t-out">sysadmin &amp; devops engineer</span>
            {"\n\n"}
            <span className="t-prompt">bikash@kathmandu</span>
            <span className="t-dim">:</span>
            <span className="t-path">~/work</span>
            <span className="t-dim">$</span> ls{"\n"}
            <span className="t-dir">infrastructure/</span>{"  "}
            <span className="t-dir">automation/</span>{"  "}
            <span className="t-dir">pipelines/</span>{"  "}
            <span className="t-dir">notes/</span>
            {"\n\n"}
            <span className="t-prompt">bikash@kathmandu</span>
            <span className="t-dim">:</span>
            <span className="t-path">~/work</span>
            <span className="t-dim">$</span> cat stack.txt{"\n"}
            <span className="t-out">windows-server  iis  sql-server</span>
            {"\n"}
            <span className="t-out">linux  wildfly  docker  wsl</span>
            {"\n"}
            <span className="t-out">jenkins  gitlab  powershell  python</span>
            {"\n\n"}
            <span className="t-prompt">bikash@kathmandu</span>
            <span className="t-dim">:</span>
            <span className="t-path">~/work</span>
            <span className="t-dim">$</span> <span className="t-cursor" />
          </pre>
        </div>
      </div>

      <div className="wrap">
        <dl className="stats">
          {stats.map((stat) => (
            <div className="stat" key={stat.value}>
              <dt>{stat.value}</dt>
              <dd>{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
