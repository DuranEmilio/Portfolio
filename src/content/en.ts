import type { Content } from "./index";

export const en: Content = {
  lang: "en",
  meta: {
    title: "Emilio Duran — Full-stack developer",
    description:
      "Portfolio of Emilio Duran, a full-stack developer from Colima, Mexico. Backends with Bun, TypeScript and PostgreSQL, React frontends, and internal AI tooling built on MCP.",
    role: "Full-stack developer",
    location: "Colima, Mexico",
  },
  nav: {
    about: "About",
    experience: "Experience",
    projects: "Projects",
    contact: "Contact",
  },
  hero: {
    status: "Available for work",
    greeting: "Hey, I'm",
    lead: "Full-stack developer focused on backend. I build APIs, data models and internal AI tooling with Bun, TypeScript and PostgreSQL.",
    facts: [
      { label: "Experience", value: "4+ years" },
      { label: "Currently", value: "Xilion" },
      { label: "Location", value: "Colima, Mexico" },
    ],
    cta: "View projects",
    panel: "A wiki that documents itself",
  },
  about: {
    paragraphs: [
      "I'm a developer from Colima, Mexico. I've spent the last four years at Xilion, the company behind Yimi, a point-of-sale platform.",
      "I started there as an intern, went on to lead the frontend team of the Yimi point of sale, and today I work on the platform's backend: a Bun and TypeScript monorepo with a REST API, job queues and PostgreSQL.",
      "Lately I've been building AI tooling for the team: an MCP server that puts our documentation and support tools inside the assistant, and a wiki that updates itself every time we ship to production.",
    ],
    stack: [
      {
        label: "Backend",
        items: [
          "Bun",
          "TypeScript",
          "Express",
          "PostgreSQL",
          "Drizzle ORM",
          "BullMQ",
          "Redis",
          "Zod",
        ],
      },
      { label: "Frontend", items: ["React", "Next.js", "Tailwind CSS"] },
      { label: "AI tooling", items: ["MCP", "Claude Code", "Obsidian"] },
      {
        label: "Also worked with",
        items: ["Turborepo", "Firebase", "Astro", "WordPress"],
      },
    ],
  },
  experience: [
    {
      company: "Xilion",
      url: "https://xilion.io",
      period: "2022 — Present",
      roles: [
        {
          date: "Present",
          title: "Backend Developer",
          description:
            "I build the backend of the Yimi platform in a Bun, TypeScript and Express monorepo: REST API, job queues on BullMQ and Redis, and PostgreSQL with Drizzle ORM. I migrate endpoints from the legacy system, design database schemas and migrations, and build internal AI tooling such as an MCP server and a wiki that documents itself.",
          tags: [
            "Bun",
            "TypeScript",
            "Express",
            "PostgreSQL",
            "Drizzle ORM",
            "BullMQ",
            "Redis",
            "MCP",
          ],
        },
        {
          date: "January 2024",
          title: "Principal Frontend Engineer",
          description:
            "I lead a team of frontend developers on the Yimi POS project, working with React, Next.js and TypeScript.",
          tags: ["React", "Next.js", "TypeScript"],
          link: "https://yimiglobal.com",
        },
        {
          date: "June 2022",
          title: "Intern",
          description:
            "I joined through an internship program where I learned web development by working on real projects, focused on frontend with React, Next.js, Tailwind CSS and TypeScript.",
          tags: ["React", "Next.js", "Tailwind CSS", "TypeScript"],
        },
      ],
    },
  ],
  projects: [
    {
      slug: "skip-locked",
      title: "skip-locked",
      kind: "Open-source library",
      description:
        "A job queue for Bun that lives in the application's PostgreSQL database, with no Redis and no dependencies. A job is enqueued in the same transaction as the data it belongs to, and the tests kill worker processes in the middle of a job to prove that none is lost.",
      tags: ["Bun", "TypeScript", "PostgreSQL", "GitHub Actions"],
      repo: "https://github.com/DuranEmilio/skip-locked",
      npm: "https://www.npmjs.com/package/skip-locked",
      caseStudy: {
        lead: "A job queue for Bun that lives in your PostgreSQL database: no Redis, no dependencies, and tests that kill workers in the middle of a job to prove that none is lost.",
        meta: [
          { label: "Role", value: "Design and implementation" },
          { label: "Period", value: "Dec 2026" },
          { label: "Status", value: "Open source, v0.2" },
        ],
        context: [
          "With a queue in Redis, saving a row and enqueueing its job are two writes to two systems. One can succeed and the other fail: a welcome email for a user that was rolled back, or a user that never gets one.",
          "skip-locked keeps the jobs in the same PostgreSQL database as the data, so both are written in one transaction. It uses the PostgreSQL client built into Bun, which leaves the library with no dependencies and small enough to read: one file of about 600 lines.",
        ],
        built: [
          "The library: transactional enqueue, retries with backoff, delayed jobs, crash recovery and graceful shutdown.",
          "Version 0.2: priorities, deduplication keys, recurring jobs, bulk enqueue, retention of finished jobs and job counts by state. Its migrations upgrade a v0.1 database and keep its jobs.",
          "Tests that run against a real PostgreSQL, including two that kill a worker process with SIGKILL in the middle of a job.",
          "A chaos test: 6,000 jobs are enqueued, one in ten in a transaction that rolls back, while four worker processes run them and one is killed and replaced every 150 to 400 ms.",
          "A check of the tests themselves: a script breaks the library in 28 ways, one at a time, and expects a test to fail each time.",
          "A benchmark against BullMQ on Redis, with its method and its limits written down.",
        ],
        diagram: {
          kind: "flow",
          caption:
            "The life of a job, from the caller's transaction to a deleted row.",
          steps: [
            {
              label: "enqueue()",
              note: "Inserts the job inside the caller's transaction",
            },
            {
              label: "COMMIT",
              note: "The job becomes visible. After a rollback it never existed",
            },
            {
              label: "NOTIFY",
              note: "PostgreSQL wakes the workers at commit, so a new job does not wait for a poll",
            },
            {
              label: "Claim",
              note: "One worker takes it with FOR UPDATE SKIP LOCKED and writes a lease on the row",
            },
            {
              label: "Handler",
              note: "Runs while the lease is renewed. If the worker dies, the lease expires and the job goes back to the queue",
            },
            {
              label: "Delete",
              note: "The statement that claims the next jobs also deletes the finished ones",
            },
          ],
        },
        decisions: [
          {
            title: "Leases, not open transactions",
            body: "A reservation is a timestamp in the row, not a lock held by an open transaction. Transactions stay short, a running job uses no connection, and a dead worker needs no detection: its lease is not renewed and expires.",
          },
          {
            title: "Late workers change nothing",
            body: "Every claim raises the job's attempt counter, and every write a worker makes checks it. A worker that lost its lease and finishes late finds that its reservation is gone, and its result is discarded.",
          },
          {
            title: "One statement per turn",
            body: "A worker's loop sends a single statement that deletes the jobs it finished and claims the next ones. An idle worker acts at once, and a busy one pays one round trip and one commit for many jobs.",
          },
          {
            title: "Say what it does not guarantee",
            body: "Delivery is at-least-once: a job can run twice when a worker dies after doing the work and before recording it. The README states that, and everything else the library does not do, as plainly as what it does.",
          },
        ],
        stats: [
          { value: "0", label: "Dependencies" },
          { value: "0", label: "Jobs lost in the chaos test" },
          { value: "28/28", label: "Planted bugs caught" },
          { value: "~30k", label: "Jobs per second" },
        ],
        statsNote:
          "Measured in December 2026 on one laptop, with everything in Docker. The chaos test kills about 45 workers per run. BullMQ on Redis runs jobs at the same rate with its defaults and enqueues them about 7 times faster. When both write every job to disk first, skip-locked runs jobs about 3 times faster and enqueues them about 2.5 times slower.",
        learnings: [
          "The benchmark changed the design. The first run measured 5,810 jobs per second and showed the worker spending a query on every finished job. With that delete merged into the claim, the same phase measured about 14,000.",
          "A fast query can depend on statistics the table does not have. On a new table PostgreSQL planned every claim as a sort of all the jobs that were due: 20,000 index entries read to claim 50. The claim now runs in a function that forbids sorting and reads about 100, and the same phase measures more than 30,000 jobs per second.",
          "A test proves nothing until it has been seen to fail. One planted bug, removing the wait between retries, passed the whole suite at first: the test checked that the job was retried, not when. It now measures the wait.",
          "Comparing defaults compares two different promises. Redis answers before a job is on disk and PostgreSQL after, so the benchmark pairs the configurations by what they can lose in a crash.",
        ],
      },
    },
    {
      slug: "signed-and-delivered",
      title: "signed-and-delivered",
      kind: "Open-source service",
      description:
        "A service that delivers webhooks, for Bun and PostgreSQL. It sends a signed HTTP request to every URL a customer registered, keeps trying for about three days and records every attempt. Its queue is skip-locked, so the whole service is one process and one database, and the tests kill it in the middle of a request to prove that every delivery still ends.",
      tags: ["Bun", "TypeScript", "PostgreSQL", "React", "Docker"],
      repo: "https://github.com/DuranEmilio/signed-and-delivered",
      image: {
        src: "/projects/signed-and-delivered-panel.webp",
        width: 1920,
        height: 1080,
        still: "/projects/signed-and-delivered-panel-still.webp",
        caption:
          "The panel while one endpoint takes a message and another answers 503 twice, until the message is sent again by hand.",
      },
      caseStudy: {
        lead: "A service that delivers webhooks: it signs every request, keeps trying for about three days and records every attempt, in one Bun process and one PostgreSQL database.",
        meta: [
          { label: "Role", value: "Design and implementation" },
          { label: "Period", value: "Dec 2026" },
          { label: "Status", value: "Open source, v0.1" },
        ],
        context: [
          "A webhook is an HTTP request to a server that someone else runs. That server can be down, slow or gone, and it has to know that the request really comes from you. Sending webhooks well means signatures, retries that last for days and a record of every attempt.",
          "signed-and-delivered does that work as a separate service. A backend tells it that something happened to one of its customers, and it delivers the event to every URL that customer registered. The queue is skip-locked, my own library, which lives in the service's PostgreSQL database, so a message and its deliveries are written in one transaction and there is no Redis to run.",
        ],
        built: [
          "The specification, written before the code: what the service promises, what it does not promise and how each promise is tested.",
          "The service: an HTTP API for applications, endpoints and messages, and the workers that deliver them, in about 1,200 lines of TypeScript.",
          "Signatures that follow Standard Webhooks. For 24 hours after a secret is rotated, every request carries the new signature and the old one.",
          "Retries on a schedule of 10 attempts in a little over 75 hours that honors retry-after. An endpoint that answers 410, or that fails a whole schedule without one success, is disabled.",
          "A guard against requests to private addresses, whatever a webhook URL says or resolves to.",
          "A panel in React, served by the same process, to read every attempt and to send a message again.",
          "Tests against a real PostgreSQL and real HTTP servers, a chaos test, and a script that breaks the service in 53 ways, one at a time, and expects a test to fail each time.",
        ],
        diagram: {
          kind: "flow",
          caption:
            "The life of a message, from the API call to an attempt on record.",
          steps: [
            {
              label: "Message",
              note: "One transaction stores the message, a delivery for each endpoint that wants its type, and a job for each delivery",
            },
            {
              label: "Job",
              note: "PostgreSQL wakes the workers at commit. The job only tells one of them to look at that delivery now",
            },
            {
              label: "Resolve",
              note: "The name is resolved and every address is checked. If one is private, nothing is sent",
            },
            {
              label: "Sign",
              note: "HMAC-SHA256 over the id, the timestamp and the exact bytes of the body",
            },
            {
              label: "Send",
              note: "To the address that was checked, with the name in Host and in the TLS handshake. 15 seconds in all",
            },
            {
              label: "Record",
              note: "One transaction writes the attempt, and ends the delivery or enqueues the next attempt",
            },
          ],
        },
        decisions: [
          {
            title: "The table is the truth, a job is a wake-up call",
            body: "The state of a delivery is a row in a table. A job in the queue only tells a worker to look at that delivery now: one that arrives twice or late finds nothing to do, and one that never arrives is noticed and its attempt recorded as lost.",
          },
          {
            title: "Connect to the address that was checked",
            body: "A webhook URL is written by someone else, and the request leaves from inside the network. The service resolves the name, refuses it when any of its addresses is not public, and connects to the address it checked. The name is not resolved a second time, so it cannot give a different answer between the check and the connection.",
          },
          {
            title: "No transaction while a request is on its way",
            body: "An endpoint can take 15 seconds to answer, and during that time the worker holds no transaction and no database connection. Recording the attempt and enqueueing the next one are a single transaction afterwards. A worker that is killed before that transaction leaves nothing written, and the job runs again.",
          },
          {
            title: "A standard, checked with someone else's code",
            body: "Requests are signed as Standard Webhooks describes, so a receiver verifies them with a library that already exists for its language. The tests do the same: every request a test server receives is verified with the reference library, not with code from this project.",
          },
        ],
        stats: [
          { value: "11", label: "Promises, each with a test" },
          { value: "0", label: "Deliveries lost in the chaos test" },
          { value: "53/53", label: "Planted bugs caught" },
          { value: "~75 h", label: "Of retries before giving up" },
        ],
        statsNote:
          "Counted and measured in December 2026 on one laptop, with PostgreSQL in Docker. The chaos test sends 4,000 messages to three endpoints that fail three requests in ten, while three processes of the service run and one is killed and replaced every 150 to 400 ms. A typical run kills about 65 processes and makes about 17,600 requests for its 12,000 deliveries, and every request carries a valid signature.",
        learnings: [
          "Writing the specification first put the hard questions at the start. One of them was whether Bun checks a certificate against the name when the URL holds an address. A test with a certificate authority of its own answered it: the name on the certificate gets a 200, and any other name is refused.",
          "Building on my own library showed what it lacks. skip-locked gives its backoff function the number of the attempt and not the error, so the queue cannot wait for a retry-after by itself. That is why each attempt is a job of its own here.",
          "The retries of a queue and the retries of a delivery are different things. The queue gives every job five attempts for what is not the endpoint's fault, such as a killed process. A job that uses them up is a wake-up call that was lost, so a job that runs every minute finds it, records the attempt as failed, and the delivery goes on with its schedule.",
        ],
      },
    },
    {
      slug: "yimi-api",
      title: "Yimi API",
      kind: "Monorepo backend",
      description:
        "Backend of the Yimi platform: a Turborepo and Bun monorepo that holds the REST API, job queues, scheduled tasks, webhooks and realtime, with packages shared across services. I work on migrating endpoints from the legacy system and on designing database schemas and migrations.",
      tags: [
        "Bun",
        "TypeScript",
        "Express",
        "PostgreSQL",
        "Drizzle ORM",
        "BullMQ + Redis",
      ],
      caseStudy: {
        lead: "The backend of a point-of-sale platform, rebuilt as one TypeScript monorepo where every service shares the same schema, permissions and logging.",
        meta: [
          { label: "Role", value: "Backend developer" },
          { label: "Period", value: "Dec 2025 — Present" },
          { label: "Status", value: "In production" },
        ],
        context: [
          "Yimi is a point-of-sale platform whose backend is being moved, endpoint by endpoint, from a legacy system to a new codebase.",
          "The new backend is a monorepo. Instead of one large server, small services share a set of internal packages for everything that has to behave the same everywhere: the database schema, permissions, logging and the OpenAPI definitions.",
        ],
        built: [
          "Migrate endpoints from the legacy system to the new REST API.",
          "Design database schemas and write the migrations that ship them.",
          "Build features end to end across services: API routes, background jobs and the events between them.",
          "Cover the work with tests; the shared suite has grown past 300 test files.",
        ],
        diagram: {
          kind: "layers",
          caption:
            "Services stay small because the shared packages carry the rules.",
          rows: [
            {
              label: "Clients",
              items: [
                "Point of sale",
                "Admin panel",
                "Customer portal",
                "AI assistants",
              ],
            },
            {
              label: "Services",
              items: ["api", "realtime", "webhook", "queues", "cron", "mcp"],
            },
            {
              label: "Shared packages",
              items: [
                "db",
                "permissions",
                "logger",
                "openapi",
                "event dispatcher",
                "docs",
              ],
            },
            { label: "Data", items: ["PostgreSQL", "Redis"] },
          ],
        },
        decisions: [
          {
            title: "One schema, one source of truth",
            body: "The Drizzle schema and its SQL migrations live in a single package that every service imports. A table changes in one place, and the type checker points at every query that has to follow.",
          },
          {
            title: "Slow work goes to a queue",
            body: "Whatever doesn't need to finish inside the request runs as a BullMQ job on Redis, in its own service. The API stays fast and a failed job is retried on its own.",
          },
          {
            title: "Migrations stay human-reviewed",
            body: "AI assistants help write code across the monorepo, but schema migrations are always written and reviewed by a person. A bad migration is the one mistake a redeploy doesn't undo.",
          },
        ],
        stats: [
          { value: "221", label: "API route definitions" },
          { value: "75", label: "Database tables" },
          { value: "115", label: "SQL migrations" },
          { value: "305", label: "Test files" },
        ],
        statsNote:
          "Figures for the whole codebase, built by the team and counted in December 2026. My share: 150+ commits since December 2025.",
        learnings: [
          "Webhook signatures need the raw request body. A global JSON parser had already consumed the stream by the time a per-route raw parser ran, so the signature could never match. Capturing the raw body once, in the global parser, fixed it at the root.",
        ],
      },
    },
    {
      slug: "yimi-mcp",
      title: "Yimi MCP",
      kind: "MCP server",
      description:
        "A Model Context Protocol server that connects AI assistants to the platform: the team searches the documentation and runs internal support tools from their assistant, with per-tool permissions.",
      tags: ["MCP", "Bun", "TypeScript", "Zod"],
      caseStudy: {
        lead: "An MCP server that puts the team's documentation and support tools inside the AI assistant they already use.",
        meta: [
          { label: "Role", value: "Design and implementation" },
          { label: "Period", value: "Jul 2026 — Present" },
          { label: "Status", value: "In production" },
        ],
        context: [
          "The platform's documentation lives in a wiki of several hundred pages, and routine support work happens in an admin panel.",
          "The MCP server exposes both to AI assistants, so a developer or a support agent can ask in plain language and get an answer backed by the documentation or by live data.",
        ],
        built: [
          "Documentation tools: full-text search over the wiki and page retrieval, sharing one corpus with the docs view of the admin panel.",
          "Support tools: account lookups and routine support operations, each one behind its own permission.",
          "Two entry points over the same server definition: stdio for local development and stateless Streamable HTTP for the team.",
          "A full-text index built in-process with MiniSearch: title boost, prefix matching, typo tolerance and a snippet around the first match.",
        ],
        diagram: {
          kind: "flow",
          caption: "From a question to an answer backed by the platform.",
          steps: [
            {
              label: "Question",
              note: "A developer or support agent asks their assistant",
            },
            {
              label: "MCP client",
              note: "Picks a tool among the ones it is allowed to see",
            },
            {
              label: "Transport",
              note: "stdio locally, Streamable HTTP for the team",
            },
            {
              label: "Permissions",
              note: "The request registers only the tools its identity may call",
            },
            { label: "Tool", note: "Input and output validated with Zod" },
            {
              label: "Source",
              note: "The docs index or live platform data",
            },
          ],
        },
        decisions: [
          {
            title: "A tool you can't call doesn't exist",
            body: "Every request builds a server with only the tools its identity is allowed to use. The assistant never lists, or tries, a tool the person has no permission for.",
          },
          {
            title: "Stateless over HTTP",
            body: "A new server instance per request avoids state shared between concurrent calls and makes per-identity registration free. The expensive part, the search index, is cached at module level.",
          },
          {
            title: "Search without infrastructure",
            body: "The index is built lazily, in the same process, on the first query: hundreds of pages in under a second. It rebuilds itself when the wiki moves forward, with no search service to deploy or keep in sync.",
          },
          {
            title: "Machine-bound tools stay local",
            body: "Tools that need a local checkout and a logged-in CLI, like triggering a documentation ingest, are registered only on the stdio entry point and never over HTTP.",
          },
        ],
        stats: [
          { value: "20", label: "Tools" },
          { value: "2", label: "Transports" },
          { value: "~500", label: "Searchable pages" },
          { value: "0", label: "Search services to run" },
        ],
        statsNote: "Counted from the repository in December 2026.",
        learnings: [
          "Answering from the wiki is faster and cheaper than letting the assistant read source code: a few pages of curated context instead of dozens of files.",
        ],
      },
    },
    {
      slug: "yimi-wiki",
      title: "Yimi Wiki",
      kind: "Living documentation",
      description:
        "An Obsidian vault maintained by an LLM that documents the backend and the frontend: endpoints, entities, modules, conventions and architecture decisions. A pipeline updates it on every push to production.",
      tags: ["Obsidian", "Claude Code", "GitHub Webhooks", "Markdown"],
      caseStudy: {
        lead: "A documentation wiki that rewrites itself: every push to production starts a pipeline where Claude updates the affected pages and a linter decides whether the result may ship.",
        meta: [
          { label: "Role", value: "Design and implementation" },
          { label: "Period", value: "2026 — Present" },
          { label: "Status", value: "In use by the team" },
        ],
        context: [
          "Documentation goes stale the moment code ships. The Yimi wiki is an Obsidian vault written and maintained by an LLM: one page per endpoint, entity, module, convention and architecture decision, all linked to each other.",
          "Keeping around 500 pages current by hand was never realistic, so updating them became a step of the delivery pipeline.",
        ],
        built: [
          "The ingest worker: it computes what changed since the last documented commit, runs Claude Code headless over that delta, lints the result and pushes the vault.",
          "The webhook receiver that starts it on every push to production.",
          "A deterministic linter that blocks the push on duplicate page names or broken links.",
          "The docs view of the admin panel and the MCP tools that read the same pages.",
        ],
        diagram: {
          kind: "flow",
          caption: "Every push to production ends in an updated wiki.",
          steps: [
            { label: "git push", note: "Code lands on the production branch" },
            {
              label: "Webhook",
              note: "GitHub notifies the platform, which answers at once",
            },
            {
              label: "Worker",
              note: "Computes the delta since the last documented commit",
            },
            {
              label: "Claude Code",
              note: "Runs headless and updates the affected pages",
            },
            { label: "Lint", note: "Blocks duplicate names and broken links" },
            {
              label: "Wiki",
              note: "The vault is pushed; docs and search refresh",
            },
          ],
        },
        decisions: [
          {
            title: "A baseline makes it idempotent",
            body: "The vault records the last commit it documented, and every run works on the delta from there. A re-sent webhook or a redeploy finds nothing to do, and a failed run is picked up by the next push.",
          },
          {
            title: "The linter has the last word",
            body: "The model writes; a deterministic check decides. A duplicate page name or a broken link in a touched file stops the push and leaves the vault for a person to review.",
          },
          {
            title: "Big deltas are split, not skimmed",
            body: "An unattended run refuses a delta above a threshold: one pass over too many commits documents them superficially and still moves the baseline forward, which leaves a permanent gap. Large deltas run in supervised chunks, each committed on its own, so a failure midway resumes from the last one.",
          },
          {
            title: "Acknowledge first, work later",
            body: "The receiver answers the webhook immediately and the real work happens in a background process, well outside the sender's timeout.",
          },
        ],
        stats: [
          { value: "~500", label: "Linked pages" },
          { value: "191", label: "Endpoints documented" },
          { value: "85", label: "Entities" },
          { value: "22", label: "Architecture decisions" },
        ],
        statsNote: "Counted from the vault in December 2026.",
        learnings: [
          "A child process inherits more than you expect. Claude Code, spawned from a Bun server running under a debugger, inherited the inspector variables (BUN_INSPECT) and crashed with EADDRINUSE. Removing only those variables fixed it; wiping the whole environment broke the CLI instead.",
          "Automation needs a way to say no. The most valuable behavior of the pipeline is knowing when it should not run unattended.",
        ],
      },
    },
    {
      slug: "loyalty-portal",
      title: "Loyalty portal",
      kind: "Stamp cards",
      description:
        "Stamp cards for Yimi businesses: each business sets up its card and its reward, and its customers collect stamps as they buy. I built the portal where customers sign up and check their card, and the passes to carry it in Apple Wallet and Google Wallet.",
      facts: [
        "Sign-up with a one-time link",
        "Customer card with a QR code",
        "Apple Wallet and Google Wallet passes",
      ],
      tags: ["React", "Bun", "Tailwind CSS", "TypeScript"],
    },
    {
      slug: "yimi-pdv",
      title: "Yimi PDV (coworking)",
      kind: "Point of sale",
      description:
        "Web point-of-sale application built with Next.js, React, PostgreSQL, Firebase and Tailwind. It lets a business run its day-to-day operation efficiently.",
      image: { src: "/projects/yimi-pdv.webp", width: 1280, height: 720 },
      link: "https://web.yimiglobal.com",
      tags: ["React", "Next.js", "Tailwind CSS"],
    },
    {
      slug: "xilion",
      title: "Xilion",
      kind: "Self-service kiosks",
      description:
        "Company website for Xilion, which sells self-service kiosks for restaurants and shops. Built with Astro, with content managed in Markdown.",
      image: { src: "/projects/xilion-page.webp", width: 1920, height: 1080 },
      link: "https://xilion.io",
      tags: ["Astro", "Markdown", "WordPress"],
    },
  ],
  contact: { title: "Let's work together" },
  ui: {
    skip: "Skip to content",
    theme: "Switch between light and dark theme",
    learnMore: "Learn more",
    liveSite: "Live site",
    privateRepo: "Private repository",
    readCase: "Read case study",
    allProjects: "All projects",
    nextProject: "Next project",
    moreProjects: "More projects",
    source: "Source",
    backToTop: "Back to top",
    sections: {
      context: "Context",
      built: "My work",
      how: "How it works",
      decisions: "Decisions",
      numbers: "By the numbers",
      learned: "What I learned",
    },
    cv: { profile: "Profile", skills: "Skills", download: "Download PDF" },
    notFound: {
      title: "Page not found",
      body: "This page doesn't exist or has moved.",
      home: "Back home",
    },
  },
};
