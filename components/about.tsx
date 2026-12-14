export function About() {
  return (
    <section className="section" id="about">
      <div className="wrap section__grid">
        <div className="section__aside reveal">
          <p className="eyebrow">01 — About</p>
          <h2>Infrastructure that stays up, and stays explained.</h2>

          <div className="now">
            <p className="now__label">Right now</p>
            <ul>
              <li>Running a Windows Server / IIS estate and its patch cycle</li>
              <li>Building Jenkins pipelines that deploy to multi-server targets</li>
              <li>Turning incidents into public notes — 200+ and counting</li>
            </ul>
          </div>
        </div>

        <div className="section__body reveal">
          <p className="lede">
            I’m a systems administrator and DevOps engineer based in Kathmandu. My days are spent
            on Windows Server fleets — IIS sites, app pools, bindings, SQL Server, patching —
            alongside Linux VMs running Java application servers, and the Jenkins pipelines that
            deploy to all of it.
          </p>
          <p>
            Most of my work is unglamorous and that’s the point: making deployments repeatable,
            access least-privilege, and failures diagnosable at 2 a.m. I like scripts that do one
            thing properly, logs that are actually readable, and a runbook that a colleague can
            follow without calling me.
          </p>
          <p>
            Outside of tickets I write. Every incident I work through becomes a note — the symptom,
            the wrong turns, the fix — and a couple of hundred of those live in a public,
            searchable knowledge base.
          </p>
          <ul className="chips">
            {["Windows Server", "IIS", "SQL Server", "Linux", "Jenkins", "GitLab", "Docker", "PowerShell", "Python"].map(
              (chip) => (
                <li key={chip}>{chip}</li>
              ),
            )}
          </ul>
        </div>
      </div>
    </section>
  );
}
