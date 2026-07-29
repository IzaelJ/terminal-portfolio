export const ASCII_NAME = `
 ██╗███████╗ █████╗ ███████╗██╗         ██╗██╗   ██╗███╗   ██╗██╗ ██████╗ ██████╗
 ██║╚══███╔╝██╔══██╗██╔════╝██║         ██║██║   ██║████╗  ██║██║██╔═══██╗██╔══██╗
 ██║  ███╔╝ ███████║█████╗  ██║         ██║██║   ██║██╔██╗ ██║██║██║   ██║██████╔╝
 ██║ ███╔╝  ██╔══██║██╔══╝  ██║    ██   ██║██║   ██║██║╚██╗██║██║██║   ██║██╔══██╗
 ██║███████╗██║  ██║███████╗███████╗╚█████╔╝╚██████╔╝██║ ╚████║██║╚██████╔╝██║  ██║
 ╚═╝╚══════╝╚═╝  ╚═╝╚══════╝╚══════╝ ╚════╝  ╚═════╝ ╚═╝  ╚═══╝╚═╝ ╚═════╝ ╚═╝  ╚═╝
`.trim();

export const WELCOME_LINES = [
  { text: ASCII_NAME, color: "green" as const },
  { text: "", color: "dim" as const },
  { text: "Senior Software Engineer | Open Source Contributor | Systems Thinker", color: "cyan" as const },
  { text: "Curitiba, BR · Available for hire", color: "dim" as const },
  { text: "", color: "dim" as const },
];

export type LineColor = "default" | "dim" | "green" | "green-bright" | "blue" | "yellow" | "red" | "purple" | "cyan" | "white";

export interface OutputLine {
  text: string;
  color?: LineColor;
  indent?: boolean;
}

export const COMMANDS: Record<string, () => OutputLine[]> = {
  help: () => [
    { text: "Available commands:", color: "yellow" },
    { text: "" },
    { text: "  about      —  who I am and what I do", color: "cyan" },
    { text: "  skills     —  technical skills and tools", color: "cyan" },
    { text: "  experience —  work history", color: "cyan" },
    { text: "  projects   —  selected open source projects", color: "cyan" },
    { text: "  contact    —  how to reach me", color: "cyan" },
    { text: "  whoami     —  short bio", color: "cyan" },
    { text: "  ls         —  list portfolio sections", color: "cyan" },
    { text: "  clear      —  clear the terminal", color: "cyan" },
    { text: "" },
    { text: "  Use ↑ / ↓ to navigate command history.", color: "dim" },
    { text: "" },
  ],

  whoami: () => [
    { text: "dev.name@portfolio:~$ cat /etc/whoami", color: "dim" },
    { text: "" },
    { text: "  Dev Name", color: "green-bright" },
    { text: "  Senior Software Engineer", color: "default" },
    { text: "" },
    { text: "  I build distributed systems and developer tooling.", color: "default" },
    { text: "  10 years of engineering across startups and large-scale infra.", color: "default" },
    { text: "" },
  ],

  about: () => [
    { text: "╔══════════════════════════════════════════════════════════════╗", color: "blue" },
    { text: "║                         ABOUT ME                            ║", color: "blue" },
    { text: "╚══════════════════════════════════════════════════════════════╝", color: "blue" },
    { text: "" },
    { text: "  Hey, I'm Dev — a software engineer with 10+ years shipping", color: "default" },
    { text: "  production systems at scale. I specialize in distributed", color: "default" },
    { text: "  systems, developer tooling, and high-throughput backends.", color: "default" },
    { text: "" },
    { text: "  I care deeply about correctness, observability, and writing", color: "default" },
    { text: "  software that doesn't wake me up at 3am.", color: "default" },
    { text: "" },
    { text: "  Currently based in San Francisco, previously at:", color: "dim" },
    { text: "    · Stripe     (Payments Infrastructure)", color: "yellow" },
    { text: "    · Cloudflare (Edge Networking)", color: "yellow" },
    { text: "    · GitHub     (Actions & CI/CD)", color: "yellow" },
    { text: "" },
    { text: "  I contribute to open source in my spare time and occasionally", color: "default" },
    { text: "  write about systems design at devname.dev/blog.", color: "cyan" },
    { text: "" },
  ],

  skills: () => [
    { text: "╔══════════════════════════════════════════════════════════════╗", color: "purple" },
    { text: "║                      SKILLS & TOOLS                         ║", color: "purple" },
    { text: "╚══════════════════════════════════════════════════════════════╝", color: "purple" },
    { text: "" },
    { text: "  Languages", color: "yellow" },
    { text: "  ─────────────────────────────────────────", color: "dim" },
    { text: "  Go          ████████████████████  Expert", color: "green-bright" },
    { text: "  Rust        █████████████████░░░  Advanced", color: "green" },
    { text: "  TypeScript  ████████████████░░░░  Advanced", color: "green" },
    { text: "  Python      ████████████░░░░░░░░  Proficient", color: "cyan" },
    { text: "  C           ████████░░░░░░░░░░░░  Familiar", color: "blue" },
    { text: "" },
    { text: "  Infrastructure & Systems", color: "yellow" },
    { text: "  ─────────────────────────────────────────", color: "dim" },
    { text: "  Kubernetes · Docker · Terraform · Helm", color: "default" },
    { text: "  PostgreSQL · Redis · Kafka · ClickHouse", color: "default" },
    { text: "  AWS · GCP · Cloudflare Workers · Fly.io", color: "default" },
    { text: "" },
    { text: "  Developer Tooling", color: "yellow" },
    { text: "  ─────────────────────────────────────────", color: "dim" },
    { text: "  Neovim · tmux · Alacritty · Fish shell", color: "default" },
    { text: "  GitHub Actions · ArgoCD · Grafana · Loki", color: "default" },
    { text: "" },
  ],

  experience: () => [
    { text: "╔══════════════════════════════════════════════════════════════╗", color: "cyan" },
    { text: "║                       EXPERIENCE                            ║", color: "cyan" },
    { text: "╚══════════════════════════════════════════════════════════════╝", color: "cyan" },
    { text: "" },
    { text: "  Staff Engineer — GitHub", color: "green-bright" },
    { text: "  2022 – Present  ·  San Francisco, CA", color: "dim" },
    { text: "  ─────────────────────────────────────", color: "dim" },
    { text: "  · Led architecture of GitHub Actions runner infrastructure", color: "default" },
    { text: "  · Reduced cold-start latency by 60% via ephemeral VM pooling", color: "default" },
    { text: "  · Mentored 8 engineers across 3 time zones", color: "default" },
    { text: "" },
    { text: "  Senior Engineer — Cloudflare", color: "green-bright" },
    { text: "  2019 – 2022  ·  San Francisco, CA", color: "dim" },
    { text: "  ─────────────────────────────────────", color: "dim" },
    { text: "  · Built Cloudflare Workers runtime internals (V8 isolation)", color: "default" },
    { text: "  · Shipped zero-downtime deployments across 300+ PoPs", color: "default" },
    { text: "  · Authored public post: 'How Workers handles 40M req/s'", color: "default" },
    { text: "" },
    { text: "  Software Engineer — Stripe", color: "green-bright" },
    { text: "  2016 – 2019  ·  San Francisco, CA", color: "dim" },
    { text: "  ─────────────────────────────────────", color: "dim" },
    { text: "  · Payments API reliability (99.999% SLA, $50B+ annual volume)", color: "default" },
    { text: "  · Designed idempotency layer used across all Stripe services", color: "default" },
    { text: "" },
  ],

  projects: () => [
    { text: "╔══════════════════════════════════════════════════════════════╗", color: "yellow" },
    { text: "║                       PROJECTS                              ║", color: "yellow" },
    { text: "╚══════════════════════════════════════════════════════════════╝", color: "yellow" },
    { text: "" },
    { text: "  runwait  ·  github.com/devname/runwait", color: "green-bright" },
    { text: "  ─────────────────────────────────────", color: "dim" },
    { text: "  Go library for orchestrating concurrent process lifecycles.", color: "default" },
    { text: "  Used in production at 40+ companies. 2.4k ★", color: "dim" },
    { text: "" },
    { text: "  kvcache  ·  github.com/devname/kvcache", color: "green-bright" },
    { text: "  ─────────────────────────────────────", color: "dim" },
    { text: "  Adaptive LRU/LFU hybrid cache with NUMA-aware sharding.", color: "default" },
    { text: "  Benchmarks 3× faster than groupcache on mixed workloads. 1.1k ★", color: "dim" },
    { text: "" },
    { text: "  termfolio  ·  github.com/devname/termfolio", color: "green-bright" },
    { text: "  ─────────────────────────────────────", color: "dim" },
    { text: "  This portfolio — a terminal emulator built in React/TypeScript.", color: "default" },
    { text: "  Supports command history, ASCII art, and color sequences. 380 ★", color: "dim" },
    { text: "" },
    { text: "  pgmig  ·  github.com/devname/pgmig", color: "green-bright" },
    { text: "  ─────────────────────────────────────", color: "dim" },
    { text: "  PostgreSQL migration runner with dry-run and rollback support.", color: "default" },
    { text: "  Ships as a single static binary. 890 ★", color: "dim" },
    { text: "" },
  ],

  contact: () => [
    { text: "╔══════════════════════════════════════════════════════════════╗", color: "red" },
    { text: "║                        CONTACT                              ║", color: "red" },
    { text: "╚══════════════════════════════════════════════════════════════╝", color: "red" },
    { text: "" },
    { text: "  Email    dev@devname.dev", color: "default" },
    { text: "  GitHub   github.com/devname", color: "cyan" },
    { text: "  Twitter  @devname", color: "cyan" },
    { text: "  Blog     devname.dev/blog", color: "cyan" },
    { text: "  Resume   devname.dev/resume.pdf", color: "cyan" },
    { text: "" },
    { text: "  Best way to reach me: email or GitHub Issues.", color: "dim" },
    { text: "  I respond within 48h on business days.", color: "dim" },
    { text: "" },
  ],

  ls: () => [
    { text: "total 6", color: "dim" },
    { text: "drwxr-xr-x  about/", color: "blue" },
    { text: "drwxr-xr-x  skills/", color: "blue" },
    { text: "drwxr-xr-x  experience/", color: "blue" },
    { text: "drwxr-xr-x  projects/", color: "blue" },
    { text: "-rw-r--r--  contact.md", color: "default" },
    { text: "-rw-r--r--  resume.pdf", color: "default" },
    { text: "" },
  ],
};

export const NOT_FOUND = (cmd: string): OutputLine[] => [
  { text: `  bash: ${cmd}: command not found`, color: "red" },
  { text: '  Type "help" for available commands.', color: "dim" },
  { text: "" },
];
