import Image from "next/image";
import type { ReactNode } from "react";
import { SectionNav, type SectionNavItem } from "@/components/section-nav";

const sectionNavItems: SectionNavItem[] = [
  { id: "robotics", label: "Robotics" },
  { id: "products", label: "Products" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
];

const images = {
  headshot: "/images/headshot.jpg",
  columbia: "/images/Columbia.jpeg", // Columbia crown crest
  a2r: "/images/tinympc.jpg",
  cartpole: "/images/cartpole.png",
  unityXr: "/images/unity.png",
  artaic: "/images/artaic-tiles.jpg",
  pacbotMaze: "/images/pacbot-maze.jpg",
  pacbotRobot: "/images/pacbot-robot.jpg",
  unscripted: "/images/unscripted-network.png",
  dexter: "/images/Dexter.png",
  beetcode: "/images/beetcode.png",
  aiSafety: "/images/ai-safety-results.png",
  spectator: "/images/projects_spec.png",
  almaworks: "/images/projects_core.jpeg",
  uiDesign: "/images/ui_design.png",
  claude: "/images/projects_claude.png",
};

type Entry = {
  title: string;
  role?: string;
  summary: ReactNode;
  link?: string;
  presentationLink?: string;
  image?: string;
  /** Two-up media band - used where one photo can't carry the project. */
  imagePair?: [string, string];
  /** Fully custom media band, e.g. an inline diagram. */
  media?: ReactNode;
  initials?: string;
  tags?: string[];
};

// Robotics & Systems - the lead pillar. Firmware, vision, autonomy, kernel work.
const roboticsEntries: Entry[] = [
  {
    title: "A2R Lab",
    role: "Research Assistant",
    summary:
      "Integrated TinyMPC into Crazyflie firmware in C++, mapping sensor readings to a 12-dimensional state vector. Fixed firmware flashing issues and used ROS 2 and Crazyswarm2 to verify a stable 1 m hover under PID control.",
    link: "https://github.com/paeb37/a2r-crazyflie-firmware",
    image: images.a2r,
    tags: ["Robotics", "C/C++"],
  },
  {
    title: "Cart-Pole Control",
    role: "Independent",
    summary:
      "Simulated swing-up and balancing in Drake. For the same disturbance, LQR commanded 30.8 N while MPC stayed within the 20 N limit. Porting MPC from Python to C++ made the median solve 8–12× faster in a 100 Hz loop.",
    link: "https://github.com/paeb37/robotics",
    presentationLink: "https://docs.google.com/presentation/d/1sc6j78FUVrfviUfkuQjwkVAj_q7e8rDf/edit",
    image: images.cartpole,
    tags: ["Drake", "MPC"],
  },
  {
    title: "Artaic",
    role: "Engineering Intern",
    summary:
      "Prototyped a vision system to check mosaic tiles before shipping. Photographed tile samples, labeled hundreds of images in Roboflow, and trained a YOLOv5 model to classify tile types with 91% accuracy.",
    link: "https://gist.github.com/paeb37/33482298d9b78631f1198d365e710c02",
    image: images.artaic,
    tags: ["Computer vision", "YOLOv5"],
  },
  {
    title: "PacBot 2024",
    role: "Software Team",
    summary:
      "Tuned A* heuristics and built ghost-prediction for Columbia's entry in the 2024 PacBot competition (robot that plays Pac-Man autonomously on a physical maze). Also prototyped a deep Q-learning policy.",
    // Points at the branch holding my commits, not the team repo's main.
    link: "https://github.com/carl-vbn/Pacbot-2024/tree/pathfinding-brandon",
    imagePair: [images.pacbotMaze, images.pacbotRobot],
    tags: ["Pathfinding", "Deep Q-learning"],
  },
  {
    title: "Unity XR Development",
    role: "Coursework",
    summary:
      "Built an iPhone AR editor that exported maze layouts as JSON and a Meta Quest 3 app that rebuilt them in VR. Also built a tilt-controlled iPhone maze and used an LLM to turn spoken directions into XR navigation commands.",
    link: "https://gist.github.com/paeb37/9c706e3ab706010e01a26688bfeea743",
    image: images.unityXr,
    tags: ["Unity", "C#"],
  },
  {
    title: "Operating Systems",
    role: "Coursework",
    summary: (
      <>
        Built a process tracker, custom scheduler, and a file system in C, down
        at the kernel level. Team project with{" "}
        <a
          href="https://gist.github.com/technology08/72c9d498f84410ef3715f24ff256f139"
          target="_blank"
          rel="noreferrer"
          className="text-accent transition-colors hover:text-accent-strong"
        >
          Connor Espenshade
        </a>
        .
      </>
    ),
    link: "https://gist.github.com/technology08/72c9d498f84410ef3715f24ff256f139",
    media: <FilesystemDiagram />,
    tags: ["C", "Kernel"],
  },
];

// Products - zero to one, with real users.
const productEntries: Entry[] = [
  {
    title: "Dexter",
    role: "Co-founder & CEO",
    summary:
      "Built an AI tool that cut manual PowerPoint redaction time by about 50%. After 15+ interviews and pilots with BCG and OC&C, we added a way to mask chart values while preserving their proportions.",
    link: "https://github.com/paeb37/dexter",
    image: images.dexter,
    tags: ["Azure", "Python", ".NET"],
  },
  {
    title: "Unscripted",
    role: "Founder",
    summary:
      "Launched an AI career coaching and networking tool that reached 200+ registered users. Built a second-pass editor that uses each user’s writing samples to rewrite drafts in their own voice.",
    link: "https://www.unscriptednarrative.com/",
    image: images.unscripted,
    tags: ["AI", "Career coaching"],
  },
  {
    title: "BeetCode",
    role: "Co-Founder",
    summary:
      "Built an AI Chrome extension that helps users prepare for coding interviews with contextual hints as they solve LeetCode problems. Reached 100+ active users across Columbia, Cornell, and Yale.",
    link: "https://chromewebstore.google.com/detail/beetcode/efiojecmnbhdecicbfnejfnegennfhlf?hl=en",
    image: images.beetcode,
    tags: ["Browser extension", "LeetCode"],
  },
  {
    title: "AI Safety",
    role: "Research",
    summary: (
      <>
        Tested whether synthetic document fine-tuning reduces chain-of-thought honesty in Qwen3 and DeepSeek. Both models lost task accuracy, while faithfulness fell from 100% to 95%. Separately, used Ollama and SillyTavern to explore how model choice, prompt placement, and chat templates affected instruction following, prompt leakage, and response consistency in a career-reflection prototype.
        <span className="mt-2 block">
          I was accepted into BlueDot Impact’s AI Safety cohort and participated in the program.
        </span>
      </>
    ),
    link: "https://docs.google.com/document/d/1iBeRhAuN98ljZeEMX26CymIUXfl6VP6YDb7nzirIupM/edit",
    image: images.aiSafety,
    tags: ["PyTorch", "Evaluation"],
  },
];

type ExperienceRow = {
  period: string;
  org: string;
  role?: string;
  summary: ReactNode;
  kind: string;
};

const experience: ExperienceRow[] = [
  {
    period: "Aug 2026 – Present",
    org: "Boston Consulting Group",
    role: "Tech/Digital Associate",
    summary:
      "Built a Claude agent to estimate $800M+ in potential AI revenue synergies and a Python pipeline to process 300K+ sales records. Led 10+ expert calls to identify PLM-to-MES integration gaps across five vendors. Defined bulk upload requirements for OrgBuilder with BCG X.",
    kind: "Consulting",
  },
  {
    period: "Sep 2025 – Jul 2026",
    org: "BD Labs, Inc. (Dexter)",
    role: "Co-founder & CEO",
    summary:
      "Piloted Dexter with BCG and OC&C, cutting manual PowerPoint redaction time by about 50%. Deployed the .NET API and Python workers on Azure Container Apps, using Service Bus to queue jobs.",
    kind: "Independent",
  },
  {
    period: "Jun – Aug 2025",
    org: "Boston Consulting Group",
    role: "Summer Associate",
    summary:
      "Presented an AI plan for factory operations to the client’s CFO and CTO and earned a fast-track Tech/Digital return offer.",
    kind: "Consulting",
  },
  {
    period: "Jun – Sep 2024",
    org: "FluidityIQ",
    role: "Software Engineering Intern",
    summary:
      "Deployed patent embedding models on Azure Kubernetes. Fixed 75% of search API bugs and made database queries 6× faster.",
    kind: "Startup",
  },
  {
    period: "Jun – Aug 2023",
    org: "Capco",
    role: "Software Engineering Intern",
    summary:
      "Fixed 66% of bugs in a U.S. bank’s Java entitlements service and presented findings to 30+ executives.",
    kind: "Mid-size",
  },
  {
    period: "2021 – 2022",
    org: "Arrow Electronics",
    role: "Machine Learning Intern",
    summary:
      "Ran 200+ experiments with Optuna and ClearML, reducing mean absolute percentage error by 68% for electronics lifecycle forecasts.",
    kind: "Enterprise",
  },
];

type Activity = {
  title: string;
  role: string;
  summary: string;
  image: string;
};

// Nested under Columbia - keeps the imagery at a fraction of the height cards
// took, without losing the visual texture entirely.
const activities: Activity[] = [
  {
    title: "Columbia Spectator",
    role: "Head of Product",
    summary:
      "Led a cross-functional product team across three of Spectator's digital products - CULPA, theSHAFT, and the mobile app - running user interviews, defining features, and shipping with engineering.",
    image: images.spectator,
  },
  {
    title: "Almaworks / CORE",
    role: "Director",
    summary:
      "Mentored 30+ early-stage Columbia founders - connecting them with the right alumni mentors and investors, and helping them sharpen their pitches across five Demo Days.",
    image: images.almaworks,
  },
  {
    title: "Columbia CS Department",
    role: "Teaching Assistant",
    summary:
      "Mentored 25 students a semester building full-stack apps in Flask and jQuery, and introduced a Figma-first workflow that cut development time 50%. Supported 600+ students through office hours and grading.",
    image: images.uiDesign,
  },
  {
    title: "Claude Builder Club",
    role: "Ambassador",
    summary:
      "Co-founded a hands-on LLM builder community with Anthropic and ran workshops on prompt design, evaluation, and model experimentation - teaching peers to build with AI.",
    image: images.claude,
  },
];

export function PortfolioPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-6xl px-6 py-12 sm:px-8 lg:px-12 lg:py-16">
        <div className="lg:grid lg:grid-cols-[300px_1fr] lg:items-start lg:gap-14">
          {/* Identity + nav - short, sticky, pinned to the top area. */}
          <aside className="lg:sticky lg:top-12 lg:self-start">
            <div className="space-y-6">
              <div className="relative h-20 w-20 overflow-hidden rounded-full border border-border bg-surface">
                <Image
                  src={images.headshot}
                  alt="Brandon Pae headshot"
                  fill
                  priority
                  sizes="80px"
                  className="object-cover"
                />
              </div>

              <div className="space-y-3">
                <h1 className="font-serif text-4xl font-semibold tracking-tight text-foreground">
                  Brandon Pae
                </h1>
                <p className="max-w-xs text-sm leading-6 text-muted">
                  Tech/Digital Associate at BCG
                </p>
                <div className="flex flex-wrap gap-2">
                  {["Robotics", "Software", "Hardware"].map((chip) => (
                    <span
                      key={chip}
                      className="rounded-full border border-border px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-muted"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </div>

              <dl className="grid gap-2 border-t border-border pt-4 text-sm">
                <div className="flex justify-between gap-4 border-b border-border/70 pb-2">
                  <dt className="text-muted">Location</dt>
                  <dd className="text-right text-foreground">Boston, MA</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted">Email</dt>
                  <dd className="text-right">
                    <a
                      href="mailto:brandon.pae@gmail.com"
                      className="text-accent transition-colors hover:text-accent-strong"
                    >
                      brandon.pae@gmail.com
                    </a>
                  </dd>
                </div>
              </dl>

              <div className="flex flex-wrap gap-3">
                <a
                  href="/files/Brandon_T_Pae_Resume.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center rounded-md border border-accent/70 px-4 py-2 text-xs font-medium uppercase tracking-[0.2em] text-accent transition-colors hover:bg-accent/10"
                >
                  Resume
                </a>
                {/* Icon-only so the row fits on one line - aria-label carries
                    the accessible name the visible text used to. */}
                <a
                  href="https://github.com/paeb37"
                  aria-label="GitHub"
                  title="GitHub"
                  className="inline-flex items-center justify-center rounded-md border border-border px-3 py-2 text-muted transition-colors hover:border-accent/50 hover:text-accent"
                  target="_blank"
                  rel="noreferrer"
                >
                  <GitHubMark className="h-4 w-4" />
                </a>
                <a
                  href="https://linkedin.com/in/brandon-pae"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                  className="inline-flex items-center justify-center rounded-md border border-border px-3 py-2 text-muted transition-colors hover:border-accent/50 hover:text-accent"
                  target="_blank"
                  rel="noreferrer"
                >
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    fill="currentColor"
                    className="h-4 w-4"
                  >
                    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z" />
                  </svg>
                </a>
              </div>

              <div className="hidden space-y-3 lg:block">
                <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted">
                  Navigation
                </p>
                <SectionNav items={sectionNavItems} />
              </div>
            </div>
          </aside>

          {/* Long-form content. */}
          <div className="mt-12 space-y-16 lg:mt-0 lg:space-y-20">
            <section id="about" className="scroll-mt-12">
              <p className="font-mono text-[11px] uppercase tracking-[0.32em] text-accent">
                About
              </p>
              <div className="mt-5 max-w-2xl space-y-4 text-lg leading-8 text-foreground">
                <p>
                  Hi, I&apos;m Brandon - my background spans software, robotics,
                  and startup building - from drone firmware and model predictive
                  control to shipping AI products. I&apos;m drawn to the
                  intersection of technology and business: figuring out what to
                  build, why it matters, and bringing it to users.
                </p>
                <p>
                  For a look at my journey into hardware and tips on getting
                  started, check out my blog{" "}
                  <a
                    href="https://notes-from-the-workbench.vercel.app/"
                    className="text-accent-strong underline underline-offset-4 hover:text-accent"
                  >
                    here
                  </a>
                  .
                </p>
              </div>
            </section>

            <section
              id="robotics"
              data-section-id
              className="scroll-mt-12 space-y-6"
            >
              <SectionHeader
                title="Robotics & Systems"
                description="Firmware and control, machine vision, autonomy, low-level systems."
              />
              <div className="grid gap-5 sm:grid-cols-2">
                {roboticsEntries.map((entry) => (
                  <ProjectCard key={entry.title} entry={entry} />
                ))}
              </div>
            </section>

            <section
              id="products"
              data-section-id
              className="scroll-mt-12 space-y-6"
            >
              <SectionHeader
                title="Products"
                description="Tools for consultants, job seekers, and students, plus research on LLM behavior."
              />
              <div className="grid gap-5 sm:grid-cols-2">
                {productEntries.map((entry) => (
                  <ProjectCard key={entry.title} entry={entry} />
                ))}
              </div>
            </section>

            <section
              id="experience"
              data-section-id
              className="scroll-mt-12 space-y-6"
            >
              <SectionHeader
                title="Experience"
                description="Engineering internships, an independent venture, and consulting at BCG."
              />
              <div className="divide-y divide-border">
                {experience.map((role) => (
                  <div
                    key={role.period}
                    className="grid gap-1 py-4 sm:grid-cols-[7rem_1fr_auto] sm:items-baseline sm:gap-6"
                  >
                    <p className="font-mono text-[11px] tracking-[0.08em] text-muted tabular-nums">
                      {role.period}
                    </p>
                    <div>
                      <p className="text-[15px] font-semibold text-foreground">
                        {role.org}{role.role ? ` - ${role.role}` : ""}
                      </p>
                      <div className="mt-0.5 text-sm leading-6 text-muted">
                        {role.summary}
                      </div>
                    </div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                      {role.kind}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section
              id="education"
              data-section-id
              className="scroll-mt-12 space-y-6"
            >
              <SectionHeader
                title="Education"
                description="Columbia, and what I did outside of class while I was there."
              />

              <div className="overflow-hidden rounded-lg border border-border bg-surface">
                <div className="grid grid-cols-[auto_1fr] gap-5 p-5">
                  <div className="relative h-14 w-14 overflow-hidden rounded-full border border-border bg-background">
                    <Image
                      src={images.columbia}
                      alt="Columbia University"
                      fill
                      sizes="56px"
                      className="object-contain p-1.5"
                    />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-semibold tracking-tight text-foreground">
                      Columbia University
                    </h3>
                    <p className="mt-0.5 text-[15px] text-foreground">
                      B.S. Computer Science,{" "}
                      <em className="italic">cum laude</em> - Minor in
                      Entrepreneurship and Innovation
                    </p>
                    <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                      3.99 GPA · 2022 - 2026
                    </p>
                    <p className="mt-2.5 text-[13px] leading-6 text-muted">
                      Operating Systems · Advanced Programming in C · Parallel
                      Optimization for Robotics · VR/AR in Unity · Artificial
                      Intelligence · Natural Language Processing
                    </p>
                  </div>
                </div>

                <div className="border-t border-border bg-background p-5">
                  <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.28em] text-muted">
                    Activities & Leadership
                  </p>
                  <div className="grid gap-4 border-l-2 border-accent/60 pl-5 sm:grid-cols-2 sm:gap-x-8">
                    {activities.map((activity) => (
                      <div
                        key={activity.title}
                        className="grid grid-cols-[44px_1fr] gap-3"
                      >
                        <div className="relative h-11 w-11 overflow-hidden rounded-md border border-border bg-surface">
                          <Image
                            src={activity.image}
                            alt={activity.title}
                            fill
                            sizes="44px"
                            className="object-cover"
                          />
                        </div>
                        <div>
                          <div className="flex flex-wrap items-baseline gap-2">
                            <p className="text-[15px] font-semibold text-foreground">
                              {activity.title}
                            </p>
                            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                              {activity.role}
                            </span>
                          </div>
                          <p className="mt-1 text-[13px] leading-6 text-muted">
                            {activity.summary}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}

function ProjectCard({ entry }: { entry: Entry }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-lg border border-border bg-surface shadow-sm transition-shadow hover:shadow-md">
      <div className="relative h-40 border-b border-border bg-background">
        <CardMedia entry={entry} />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4">
        {entry.role || entry.link ? (
          <div className="flex items-center justify-between gap-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-accent">
              {entry.role}
            </p>
            {entry.link ? (
              <CardLink href={entry.link} label={entry.title} />
            ) : null}
          </div>
        ) : null}
        <h3 className="font-serif text-lg font-semibold tracking-tight text-foreground">
          {entry.link ? (
            <a
              href={entry.link}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-accent"
            >
              {entry.title}
            </a>
          ) : (
            entry.title
          )}
        </h3>
        <p className="text-sm leading-6 text-muted">{entry.summary}</p>
        {entry.presentationLink ? (
          <a
            href={entry.presentationLink}
            target="_blank"
            rel="noreferrer"
            className="text-sm text-accent transition-colors hover:text-accent-strong"
          >
            Presentation
          </a>
        ) : null}
        {entry.tags ? (
          <div className="mt-auto flex flex-wrap gap-2 pt-1">
            {entry.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-border px-2 py-1 text-[10px] uppercase tracking-[0.18em] text-muted"
              >
                {tag}
              </span>
            ))}
          </div>
        ) : null}
      </div>
    </article>
  );
}

/**
 * Outbound link affordance on a card. Shows the GitHub mark for repos and
 * gists, an arrow for anything else, so the destination is legible before
 * the click.
 */
function CardLink({ href, label }: { href: string; label: string }) {
  const isGitHub = /(^|\.)github\.com/.test(new URL(href).hostname);

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={`${label} - ${isGitHub ? "source on GitHub" : "visit site"}`}
      title={isGitHub ? "Source on GitHub" : "Visit site"}
      className="flex-none rounded-md border border-border p-1.5 text-muted transition-colors hover:border-accent/50 hover:text-accent"
    >
      {isGitHub ? (
        <GitHubMark className="h-3.5 w-3.5" />
      ) : (
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-3.5 w-3.5"
        >
          <path d="M7 17 17 7M9 7h8v8" />
        </svg>
      )}
    </a>
  );
}

function GitHubMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="currentColor"
      className={className}
    >
      <path d="M12 .5A11.5 11.5 0 0 0 .5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.2 1.77 1.2 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.29 1.19-3.1-.12-.3-.52-1.47.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.5 3.17-1.18 3.17-1.18.63 1.58.24 2.75.12 3.04.74.82 1.19 1.85 1.19 3.11 0 4.43-2.7 5.41-5.26 5.7.41.35.78 1.05.78 2.12v3.14c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12 11.5 11.5 0 0 0 12 .5z" />
    </svg>
  );
}

function CardMedia({ entry }: { entry: Entry }) {
  if (entry.media) {
    return <>{entry.media}</>;
  }

  if (entry.imagePair) {
    const [primary, secondary] = entry.imagePair;

    return (
      <div className="grid h-full grid-cols-[1.5fr_1fr] gap-px bg-border">
        {[primary, secondary].map((src) => (
          <div key={src} className="relative bg-background">
            <Image
              src={src}
              alt={entry.title}
              fill
              sizes="(min-width: 640px) 20vw, 50vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>
    );
  }

  return (
    <EntryMedia
      image={entry.image}
      initials={entry.initials}
      alt={entry.title}
      sizes="(min-width: 640px) 40vw, 100vw"
    />
  );
}

function EntryMedia({
  image,
  initials,
  alt,
  sizes,
  priority,
}: {
  image?: string;
  initials?: string;
  alt: string;
  sizes: string;
  priority?: boolean;
}) {
  if (image) {
    return (
      <Image
        src={image}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className="object-cover"
      />
    );
  }

  return (
    <div className="flex h-full w-full items-center justify-center bg-accent/8 font-serif text-3xl font-semibold text-accent">
      {initials}
    </div>
  );
}

/**
 * The filesystem we built, drawn rather than photographed - the whiteboard
 * sketch it came from was an angled phone shot that wouldn't hold up at card
 * size. Colors come from the theme tokens so it tracks the palette.
 */
function FilesystemDiagram() {
  const blocks = [
    { label: "superblock", accent: true },
    { label: "inode store", accent: false },
    { label: "data block 0", accent: false },
    { label: "data block 1", accent: false },
  ];

  return (
    <div className="flex h-full w-full items-center justify-center p-3">
      <svg
        viewBox="0 0 330 150"
        preserveAspectRatio="xMidYMid meet"
        role="img"
        aria-label="Filesystem layout: superblock, inode store, and data blocks on disk, linked to a directory entry and file contents."
        className="h-full w-full font-mono"
      >
        <text x="16" y="13" fontSize="6.5" letterSpacing="1.2" className="fill-muted">
          ON DISK
        </text>
        <text x="198" y="13" fontSize="6.5" letterSpacing="1.2" className="fill-muted">
          RESOLVED
        </text>

        {blocks.map((block, index) => {
          const y = 22 + index * 28;

          return (
            <g key={block.label}>
              <rect x="16" y={y} width="112" height="28" className="fill-surface" />
              <rect
                x="16"
                y={y}
                width="112"
                height="28"
                fill="none"
                strokeWidth="1"
                className={block.accent ? "stroke-accent/70" : "stroke-border"}
              />
              <text
                x="26"
                y={y + 18}
                fontSize="8"
                className={block.accent ? "fill-accent" : "fill-muted"}
              >
                {block.label}
              </text>
            </g>
          );
        })}

        {[
          "M128 64 C 160 64, 168 44, 198 44",
          "M128 92 C 160 92, 168 102, 198 102",
          "M128 120 C 160 120, 168 112, 198 112",
        ].map((d) => (
          <path
            key={d}
            d={d}
            fill="none"
            strokeWidth="0.9"
            className="stroke-accent/60"
          />
        ))}

        <rect x="198" y="26" width="112" height="36" className="fill-surface" />
        <rect
          x="198"
          y="26"
          width="112"
          height="36"
          fill="none"
          strokeWidth="1"
          className="stroke-accent/70"
        />
        <text x="208" y="42" fontSize="8" className="fill-accent">
          dentry
        </text>
        <text x="208" y="55" fontSize="8" className="fill-muted">
          hello.txt
        </text>

        <rect x="198" y="82" width="112" height="46" className="fill-surface" />
        <rect
          x="198"
          y="82"
          width="112"
          height="46"
          fill="none"
          strokeWidth="1"
          className="stroke-border"
        />
        <text x="208" y="102" fontSize="8" className="fill-muted">
          file contents
        </text>
        <text x="208" y="115" fontSize="8" className="fill-muted">
          of hello.txt
        </text>
      </svg>
    </div>
  );
}

function SectionHeader({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <header className="border-b border-border pb-4">
      <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <h2 className="font-serif text-2xl font-semibold tracking-tight text-foreground">
          {title}
        </h2>
        <p className="max-w-md text-sm leading-6 text-muted">{description}</p>
      </div>
    </header>
  );
}
