export type IconName = "server" | "pipeline" | "layers" | "code" | "network" | "lock";

export const profile = {
  name: "Bikash Kunwar",
  role: "Systems & DevOps Engineer",
  location: "Kathmandu, Nepal",
  timezone: "UTC+5:45",
  github: "https://github.com/Archiso17",
  notes: "https://archiso17.github.io/knowledge-base/",
  repo: "https://github.com/Archiso17/ODIN_PROJECT",
  url: "https://kunwarbikash.com.np",
} as const;

export const navItems = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#practice", label: "Approach" },
  { href: "#notes", label: "Notes" },
  { href: "#contact", label: "Contact" },
] as const;

export const stats = [
  { value: "200+", label: "troubleshooting notes published publicly" },
  { value: "20+", label: "Windows / IIS servers I look after" },
  { value: "1 rule", label: "if it isn’t written down, it isn’t fixed" },
] as const;

export type SkillGroup = {
  icon: IconName;
  title: string;
  tags: string[];
  note: string;
};

export const skillGroups: SkillGroup[] = [
  {
    icon: "server",
    title: "Systems & servers",
    tags: ["Windows Server", "IIS", "SQL Server", "Linux (Ubuntu)", "WildFly / JBoss", "Active Directory", "Local accounts", "RDP"],
    note: "Sites, app pools, bindings, permissions, services, and the Event Viewer rabbit holes that follow.",
  },
  {
    icon: "pipeline",
    title: "CI/CD & automation",
    tags: ["Jenkins", "Groovy pipelines", "GitLab", "Git", "FTP / Web Deploy", "PowerShell", "Scheduled tasks"],
    note: "Declarative and scripted pipelines, multi-target releases, and build steps that fail loudly instead of silently.",
  },
  {
    icon: "layers",
    title: "Containers & virtualisation",
    tags: ["Docker", "Docker Hub", "WSL 2", "VM provisioning", "Snapshots & backups"],
    note: "Repeatable local environments, image builds, and restores that have been tested rather than assumed.",
  },
  {
    icon: "code",
    title: "Code & data",
    tags: ["PowerShell", "Python", "Bash", "SQL", "HTML / CSS / JS", "Markdown"],
    note: "Automation scripts, small internal tools, query tuning, and documentation that renders properly.",
  },
  {
    icon: "network",
    title: "Networking",
    tags: ["Switches", "VLANs", "IGMP / multicast", "Firewall rules", "DNS", "Packet-level triage"],
    note: "Enough packet captures and switch counters to tell an application bug from a network one.",
  },
  {
    icon: "lock",
    title: "Security & hygiene",
    tags: ["Least privilege", "Patch management", "Log access", "Secret handling", "Hardening"],
    note: "Read-only accounts instead of shared passwords, and secrets that never end up in a commit.",
  },
];

export type Project = {
  title: string;
  kicker: string;
  body: string;
  tags: string[];
  link?: { href: string; label: string };
};

export const projects: Project[] = [
  {
    title: "Multi-target deployment pipeline",
    kicker: "Jenkins · Groovy · PowerShell · IIS",
    body: "A single Jenkins pipeline that builds an enterprise .NET application and ships it to a fleet of IIS servers over FTP and Web Deploy. Parameterised targets, pre-flight checks, per-server status reporting, and a rollback path that doesn’t involve panic.",
    tags: ["Jenkins", "Groovy", "Web Deploy", "PowerShell"],
  },
  {
    title: "IIS fleet standardisation",
    kicker: "Windows Server · IIS · access control",
    body: "Rolled out a consistent operating model across 20+ standalone IIS servers: read-only log-viewer accounts for audit access, a repeatable patch routine, and Event Viewer / IIS log access without a single shared password floating around.",
    tags: ["Windows Server", "IIS", "AuthN", "Patching"],
  },
  {
    title: "Public troubleshooting knowledge base",
    kicker: "MkDocs · Markdown · GitHub Pages",
    body: "200+ notes harvested from real incidents and sanitised of anything confidential, then published as a searchable static site with navigation, dark mode and full-text search. The build and deploy run themselves.",
    tags: ["MkDocs", "Python", "GitHub Actions"],
    link: { href: "https://archiso17.github.io/knowledge-base/", label: "Browse the notes" },
  },
  {
    title: "WildFly multicast diagnosis",
    kicker: "Linux · JBoss/WildFly · networking",
    body: "Traced application servers that would randomly stall their logging, and narrowed it to multicast traffic and IGMP behaviour on the switch rather than the app itself. A case study in measuring before rebuilding.",
    tags: ["WildFly", "IGMP", "tcpdump", "Linux"],
  },
  {
    title: "Pyffuf",
    kicker: "Python · security tooling",
    body: "A small Python wrapper around ffuf that turns ad-hoc web fuzzing into repeatable runs with sane defaults and consistent output. Open source, deliberately unambitious, useful every time.",
    tags: ["Python", "CLI", "ffuf"],
    link: { href: "https://github.com/Archiso17/Pyffuf", label: "View on GitHub" },
  },
  {
    title: "User management console",
    kicker: "HTML · JavaScript · CRUD",
    body: "A compact admin console for managing user and role records — create, edit, search, and audit-friendly listings. Built to practise clean state handling in plain front-end code, without a framework doing the thinking.",
    tags: ["JavaScript", "HTML/CSS", "REST"],
    link: { href: "https://github.com/Archiso17/User_Management_Console", label: "View on GitHub" },
  },
];

export const steps = [
  {
    title: "Measure before rebuilding",
    body: "Read the logs, capture the traffic, check the counter. The root cause is usually one layer below where the ticket landed.",
  },
  {
    title: "Automate the second time",
    body: "Do it once by hand to understand it, then script it so nobody has to remember the sequence again — including me.",
  },
  {
    title: "Least privilege by default",
    body: "Read-only where read-only will do. Named accounts instead of shared ones. Secrets out of repositories and out of chat.",
  },
  {
    title: "Write it down, then publish it",
    body: "Every fix becomes a note. If a colleague can follow it without asking me, the incident is genuinely closed.",
  },
] as const;

export const contactLinks = [
  { label: "GitHub", value: "github.com/Archiso17", href: "https://github.com/Archiso17" },
  { label: "Knowledge base", value: "archiso17.github.io/knowledge-base", href: "https://archiso17.github.io/knowledge-base/" },
  { label: "This site", value: "source on GitHub", href: "https://github.com/Archiso17/ODIN_PROJECT" },
] as const;
