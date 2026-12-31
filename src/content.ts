export const profile = {
  name: 'Dayshawn Terry',
  title: 'Software engineer',
  email: 'Dayshawn21@gmail.com',
  github: 'https://github.com/Dayshawn21',
  linkedin: 'https://linkedin.com/in/dayshawn-terry',
  resume: '/Dayshawn_Terry_Resume.pdf',
  location: 'Houston, Texas',
  year: 2026,
  introduction:
    'I spent five years at Visualutions, where I owned the front end of a 30-module healthcare analytics application used by 400+ people across 50 tenants. In my independent projects I build the full stack, from APIs and data pipelines to AI features and their evaluations.',
  shareIntro:
    'Dayshawn Terry — software engineer with 5 years of production React/TypeScript healthcare experience at Visualutions (400+ users, 50 tenants) plus independent full-stack and AI projects with live demos and evaluations:',
};

export type PipelineIcon = 'code' | 'calendar' | 'layers' | 'model' | 'check' | 'screen';

export interface PipelineStage {
  name: string;
  technology: string;
  icon: PipelineIcon;
  heading: string;
  description: string;
}

export interface Project {
  id: string;
  name: string;
  tagline: string;
  summary: string;
  role: string;
  technologies: string[];
  liveUrl: string;
  secondaryLive?: { label: string; url: string };
  sourceUrl?: string;
  explanationUrl?: string;
  liveNote?: string;
  thumbnail?: { src: string; smallSrc?: string; width: number; height: number };
  problem: string;
  constraints: string;
  implementation: string;
  test: string;
  takeaway: string;
  stat: { value: string; label: string };
  result: string;
  tradeoff: string;
  next: string;
  example?: string;
  report?: string;
  screenshot?: {
    src: string;
    mobileSrc: string;
    alt: string;
    caption?: string;
    width: number;
    height: number;
    mobileWidth: number;
    mobileHeight: number;
  };
  pipeline: PipelineStage[];
  decisions: { area: string; description: string; lesson: string }[];
}

export const projects: Project[] = [
  {
    id: 'claim-denial-helper',
    name: 'Claim Denial Helper',
    tagline: 'Applied AI in healthcare',
    problem:
      'Billing staff need to know why a claim was denied before deciding what to do. An appeal wastes time when the claim simply needs a correction.',
    constraints:
      'I used synthetic cases for one payer, Original Medicare, and one coverage policy, L39240, with its billing article A58993. A reviewer needs to trace each recommendation to a specific rule and record field.',
    implementation:
      'The local workflow pairs each record with the policy version in effect on the service date. Claude returns structured references. Python checks those references and renders facts from the record. A person reviews the draft before export.',
    test: 'I committed the labels before tuning the prompt (cases drafted with Claude Code and reviewed by me). On December 9, 2026 I ran the 13 held-out synthetic cases once with Claude Opus 5.5 at high effort. The run cost $0.4879. I scored the action separately from the policy criterion and complete set of required fields.',
    stat: { value: '12/13', label: 'actions right (9/13 full citations)' },
    takeaway:
      'On 13 held-out synthetic cases, the model chose the expected action 12 times and cited all required evidence 9 times.',
    result:
      '12 of 13 actions matched the labels. Only 9 of 13 cited all required evidence. This small synthetic sample cannot establish confidence on real denials or measure appeal outcomes.',
    report: 'https://github.com/Dayshawn21/claim-denial-helper/blob/master/eval/heldout-results.md',
    example:
      'In HO-03 the intake note predated the pain onset it described. The model asked for documentation where the label expected an appeal. I kept the miss in the score. HO-10, HO-11 and HO-12 chose the right action but omitted the clinical diagnosis, procedure and remittance remark respectively.',
    tradeoff:
      'The automated scores missed a misleading deadline. HO-12 correctly recommended a correction, yet the screen still showed an appeal date. I suppressed that deadline when the remittance rules out an appeal and made empty fields read “none listed”.',
    next: 'I’d add workflow tests that check the whole screen against the recommended action, then label a separate set before adding another payer.',
    summary:
      'My AI assistant (built with Claude Code) helps billing staff review synthetic Medicare denials. It shows the evidence behind each recommendation to correct the claim, gather documentation or appeal.',
    role: 'Independent project · synthetic data only · built with Claude Code',
    technologies: ['Next.js', 'React', 'TypeScript', 'Python', 'FastAPI', 'PostgreSQL', 'Claude API'],
    liveUrl: 'https://claim-denial-helper.vercel.app/',
    sourceUrl: 'https://github.com/Dayshawn21/claim-denial-helper',
    liveNote:
      'The public demo replays saved runs, each labeled with its model, effort, and cost. Nothing in it calls the model.',
    thumbnail: { src: '/claim-denial-correction.jpg', width: 1100, height: 800 },
    screenshot: {
      src: '/claim-denial-helper.jpg',
      mobileSrc: '/claim-denial-helper-mobile.jpg',
      alt: 'A saved Claim Denial Helper run for a synthetic lumbar injection claim denied CO-50: the decision card shows Appeal as the chosen step out of correct, gather documentation, or appeal, beside a redetermination deadline of January 25, 2027 with each step of the date calculation listed.',
      width: 1200,
      height: 750,
      mobileWidth: 390,
      mobileHeight: 640,
    },
    pipeline: [
      {
        name: 'Records',
        icon: 'layers',
        technology: 'PostgreSQL',
        heading: 'Match the policy to the case.',
        description:
          'Synthetic claim fields, remittance codes and dated policy sections supply the evidence for the local decision run.',
      },
      {
        name: 'Decision',
        icon: 'model',
        technology: 'Python + Claude',
        heading: 'Request a structured decision.',
        description:
          'The model selects an action and cites policy and record identifiers. Each live call logs its cost against a daily cap.',
      },
      {
        name: 'Checks',
        icon: 'check',
        technology: 'Python',
        heading: 'Check each draft.',
        description:
          'Code renders the cited values and blocks unsupported numbers and dates. A missing fact can mean asking for documentation instead of drafting a letter.',
      },
      {
        name: 'Review',
        icon: 'screen',
        technology: 'FastAPI + Next.js',
        heading: 'Show the evidence to a person.',
        description:
          'A reviewer inspects the recommendation and any draft. Approval and export repeat the factual checks.',
      },
      {
        name: 'Replay',
        icon: 'code',
        technology: 'Static JSON',
        heading: 'Publish a separate snapshot.',
        description:
          'An export script saves runs for the public Next.js demo. Visitors read bundled JSON without a model, API or database connection.',
      },
    ],
    decisions: [
      {
        area: 'Facts in code',
        description:
          'The model returns an action, the policy criterion, and the record fields it relied on. Code writes every factual sentence from the stored values, and any number or date in the model’s prose that is not among the cited values blocks the draft. The check runs again at approval and at export.',
        lesson: 'Let the model choose. Let stored data state the facts.',
      },
      {
        area: 'Deadlines',
        description:
          'The appeal deadline is computed in code from the notice date, the Medicare manual’s 5-day mail presumption and 120-day window, and weekend and federal-holiday rollover. When a date is missing, the app names it instead of guessing.',
        lesson: 'A date someone will act on should never come from a guess.',
      },
      {
        area: 'Scoring rules',
        description:
          'Thirteen labeled synthetic cases were committed before any prompt tuning and run once. The model chose the expected action in 12 and cited all the labeled evidence in 9. The one wrong decision traced to a date conflict in the case data, and it stands as scored. Thirteen cases is a small sample, and it does not measure real denials or whether appeals win.',
        lesson: 'A small, fixed test set run once says more than a tuned one.',
      },
      {
        area: 'Replay-only demo',
        description:
          'A public text box would invite pasted real patient records, and every call costs money. The public build replays saved runs instead. Live calls run only locally, behind a flag and a daily spend cap.',
        lesson: 'The safest public demo is one that cannot receive real data.',
      },
    ],
  },
  {
    id: 'front-desk-board',
    name: 'Front Desk Board',
    tagline: 'Full-stack workflows',
    problem:
      'Two receptionists can see the same chair as free. If both book it, staff have to resolve the conflict while patients wait.',
    constraints:
      'The schedule has to respect practice hours, staff permissions and visit status. Every practice, provider and patient is fictional.',
    implementation:
      'React manages the schedule and form feedback. I directed and reviewed the AI-assisted C# API implementation. The server checks the user’s practice and permissions before writing a change through Entity Framework Core.',
    test: 'The UI runs 752 unit tests and 98 Playwright tests in CI, and the C#/.NET 10 API runs 319 xUnit tests against SQLite and PostgreSQL. An automated concurrency test sends ten simultaneous requests for the same slot. Playwright and axe cover both themes.',
    stat: { value: '1/10', label: 'accepted in concurrency test' },
    takeaway: 'In an automated concurrency test with ten simultaneous requests for the same slot, the API accepted one booking.',
    result:
      'Only one of the competing bookings succeeds in the test. The other requests cannot create duplicate visits.',
    example:
      'Two staff members select Chair 2 at 9 AM. The API checks availability and writes the first booking in one serializable transaction. The second request hits a conflict (HTTP 409). The board refreshes so the second receptionist can pick another time.',
    tradeoff:
      'The browser demo is easy to try, but it can only simulate a competing user. The separate API demo exercises server-side rules. The free host uses SQLite, while the AWS setup uses PostgreSQL.',
    next: 'I’d test the recovery step with receptionists. Can they find another chair quickly without having to enter the patient’s details twice?',
    summary:
      'I built a scheduling board (with Claude Code) for a fictional dental office. Staff can use AI to fill in a booking, confirm a slot and follow patients from check-in to checkout. The API prevents double-booking.',
    role: 'Independent project · invented data only · built with Claude Code',
    technologies: [
      'React',
      'TypeScript',
      'TanStack Query',
      'C#',
      'ASP.NET Core',
      'EF Core',
      'PostgreSQL',
      'Claude API',
      'Playwright',
    ],
    liveUrl: 'https://front-desk-board.vercel.app/',
    secondaryLive: { label: 'Live demo on the C# API', url: 'https://front-desk-board-csharp.vercel.app/' },
    sourceUrl: 'https://github.com/Dayshawn21/front-desk-board',
    explanationUrl: 'https://github.com/Dayshawn21/front-desk-board/blob/main/docs/TOUR.md',
    thumbnail: {
      src: '/thumb-front-desk-board.jpg',
      smallSrc: '/thumb-front-desk-board-640.jpg',
      width: 920,
      height: 486,
    },
    screenshot: {
      src: '/front-desk-board.jpg',
      mobileSrc: '/front-desk-board-mobile.jpg',
      alt: 'Front Desk Board’s schedule in dark mode: chairs as columns, colour-coded visit statuses, a now line at 9:40 AM, and a red banner flagging a double-booking in Chair 2.',
      width: 1200,
      height: 750,
      mobileWidth: 640,
      mobileHeight: 589,
    },
    pipeline: [
      {
        name: 'Request',
        icon: 'screen',
        technology: 'React',
        heading: 'Read the booking request.',
        description: 'A receptionist can type a request or enter the details directly on the board.',
      },
      {
        name: 'Assist',
        icon: 'code',
        technology: 'Claude API',
        heading: 'Suggest fields.',
        description:
          'An optional server route asks Claude to extract fields. Deterministic scheduling rules find open times.',
      },
      {
        name: 'Confirm',
        icon: 'calendar',
        technology: 'React',
        heading: 'Keep staff in control.',
        description: 'The employee reviews the details, chooses a time and confirms the booking.',
      },
      {
        name: 'Validate',
        icon: 'check',
        technology: 'ASP.NET Core',
        heading: 'Check again on the server.',
        description: 'The C# API checks permissions, hours and overlaps even if the browser already checked.',
      },
      {
        name: 'Save',
        icon: 'layers',
        technology: 'EF Core',
        heading: 'Commit or report a conflict.',
        description:
          'The transaction protects the booking. Version checks on edits prevent stale writes. TanStack Query refetches the schedule.',
      },
    ],
    decisions: [
      {
        area: 'Server state',
        description:
          'Nearly all of the state is server data, so it lives in the TanStack Query cache with per-practice keys. Mutations refetch, every status change and move can be undone, and the mock API returns a 409 when someone else just took the slot.',
        lesson: 'Most frontend state is server state. Treat it that way and the UI stays simpler.',
      },
      {
        area: 'Business rules',
        description:
          'The status workflow, role permissions, overlap detection, and open-slot finder are pure functions with no React in them, built test-first. Times are the practice’s wall-clock strings, not Date objects, so results never shift with the viewer’s timezone.',
        lesson: 'Rules that live outside the components are easier to test and harder to break.',
      },
      {
        area: 'C# API',
        description:
          'An ASP.NET Core (.NET 10) API with EF Core enforces the same permissions, workflow steps, and double-booking rules on every request. Each visit carries a version, so a stale save gets a 409, and 319 xUnit tests run against both SQLite and PostgreSQL.',
        lesson: 'Hiding a button is a hint. The server is where a rule actually holds.',
      },
      {
        area: 'AI booking assist',
        description:
          'Claude turns a typed request into form fields through a server route that keeps the API key off the browser. Deterministic code picks the open times, a person always books, and the latest run of a 51-case eval got 50 fully correct.',
        lesson: 'Let the model fill in the form. Let code and people make the decisions.',
      },
      {
        area: 'Accessibility',
        description:
          'I hand-built the dialog, tabs, and toast instead of using a UI library: dialogs trap and return focus, tabs follow the ARIA pattern, and changes are announced. axe runs on every screen, in both themes, in CI.',
        lesson: 'Accessibility holds up when it is tested, not only intended.',
      },
    ],
  },
  {
    id: 'lineform',
    name: 'Lineform',
    tagline: 'Data engineering & ML',
    problem:
      'Sports analysts comparing a forecast to market odds need to know that both refer to the same event and that the forecast existed before play began.',
    constraints:
      'Feeds disagree on names and timestamps. A late result can leak into a backtest, and a large report can exhaust the API host’s memory.',
    implementation:
      'I separated 24 scheduled Python jobs from the request path so FastAPI serves stored analysis to React without rebuilding reports. I also built Ask Lineform (with Claude Code) on the Claude API with six tools, input checks, spend caps, and a 30-case eval suite.',
    test: 'I set the evaluation rules before reading the holdout data. Ask Lineform passed 26 of 30 eval cases on 2026-11-29, checking that it calls the right tools and grounds every number in stored results.',
    stat: { value: '12,068', label: 'held-out matches · gated soccer' },
    takeaway: 'Tested 12,068 held-out matches and withheld the soccer model from production after it failed its release gate.',
    result:
      'The tennis holdout included 12,068 ATP and WTA matches from 2023 to 2025. The soccer team-strength model failed its release test, so the public soccer view shows market odds only.',
    tradeoff:
      'Batching fixed a timeout, but scheduled reports can lag behind a changing feed. A daily freshness check helps surface missing updates.',
    next: 'I’d show the age of each input beside the comparison so a reader can tell when two sources updated at different times.',
    summary:
      'A full-stack sports analytics pipeline matching records across 8+ providers, paired with Ask Lineform—a Claude tool-use assistant with SSE streaming, spend limits, and a 30-case eval suite.',
    role: 'Independent full-stack development',
    technologies: ['React', 'TypeScript', 'Python', 'FastAPI', 'PostgreSQL', 'Claude API'],
    liveUrl: 'https://sportapp-web-7v3r.onrender.com/#/',
    sourceUrl: 'https://github.com/Dayshawn21/Sports-Baseline',
    explanationUrl: 'https://sportapp-web-7v3r.onrender.com/#/how-it-works',
    thumbnail: { src: '/thumb-lineform.jpg', smallSrc: '/thumb-lineform-640.jpg', width: 920, height: 590 },
    liveNote:
      'The live app can take a moment to load. If it’s unavailable, everything on this page still explains how it works.',
    screenshot: {
      src: '/lineform-game.jpg',
      mobileSrc: '/lineform-game-mobile.jpg',
      alt: 'Lineform’s NBA game page for San Antonio at Boston: team records and tip-off time, a card marked Market estimate only showing the de-vigged DraftKings price, each team’s average point margin, and a caveat that NBA has no Lineform game model yet.',
      caption: 'An NBA game page from Lineform’s public app, December 2026.',
      width: 1200,
      height: 522,
      mobileWidth: 780,
      mobileHeight: 1168,
    },
    pipeline: [
      {
        name: 'Providers',
        technology: '8+ feeds',
        icon: 'layers',
        heading: 'Start with the source.',
        description:
          'Schedules identify the fixtures. Box scores describe what happened. Sportsbook prices provide a benchmark for the models.',
      },
      {
        name: 'Ingestion',
        technology: 'GitHub Actions',
        icon: 'calendar',
        heading: 'Collect on a schedule.',
        description:
          'Twenty-four scheduled GitHub Actions jobs gather schedules, box scores, sportsbook odds, and prop lines from 8+ providers for tennis, the NFL, the NBA, the NHL, and soccer, and a daily check flags any feed that has gone stale.',
      },
      {
        name: 'Normalize',
        technology: 'Python + PostgreSQL',
        icon: 'layers',
        heading: 'Give every source a shared language.',
        description:
          'Different providers name the same players, teams, and events differently. Those records are matched to shared identities so the application can compare related information consistently.',
      },
      {
        name: 'Database',
        technology: 'PostgreSQL',
        icon: 'layers',
        heading: 'Store the history.',
        description:
          'The schema keeps events, odds and projections under shared identifiers. Alembic tracks changes to the schema.',
      },
      {
        name: 'Model',
        technology: 'Python + XGBoost',
        icon: 'model',
        heading: 'Compare predictions with the market.',
        description:
          'Models produce win probabilities and stat projections. Sportsbook odds are adjusted to remove the bookmaker’s margin, including three-way markets with a draw for soccer, creating a fair market probability for comparison.',
      },
      {
        name: 'Evaluate',
        technology: 'Out-of-sample checks',
        icon: 'check',
        heading: 'Let the evidence do the talking.',
        description:
          'Predictions are stored before events begin and graded against the results afterward. Out-of-sample and forward checks help keep outcomes from leaking into their own evaluation.',
      },
      {
        name: 'API',
        technology: 'FastAPI',
        icon: 'code',
        heading: 'Serve stored results.',
        description:
          'The API exposes event data and available evaluation reports. Upcoming events can appear before a result exists.',
      },
      {
        name: 'Interface',
        technology: 'FastAPI + React',
        icon: 'screen',
        heading: 'Make the system understandable.',
        description:
          'A typed API connects the backend to a React interface with TanStack Query caching. Visitors can explore upcoming events, match analysis, and each model’s track record, and save prop lines to a Watchlist that flags when a line moves.',
      },
    ],
    decisions: [
      {
        area: 'Query performance',
        description:
          'An endpoint timed out because one query fetched a list and another ran for each item. I replaced that N+1 pattern with batches that fetch related rows together, added a PostgreSQL index (with Claude Code) that cut a read from 7.27 s to 0.07 s without blocking writes, and moved heavy report builds into scheduled jobs to stay within a 512 MB host.',
        lesson: 'A responsive interface starts with understanding what happens behind the API.',
      },
      {
        area: 'Data quality',
        description:
          'I built the FastAPI backend and a 58-migration PostgreSQL schema alongside the React client. Shared player and event identities make providers comparable, and about 8,700 automated tests run in CI.',
        lesson: 'Collecting data is only the beginning. Keeping it coherent is part of the product.',
      },
      {
        area: 'Model evaluation',
        description:
          'I validated every model on held-out seasons, including 12,068 tennis matches, under evaluation rules written before the data was read. The app withholds predictions when the evidence does not support them, so soccer shows market odds only. Its team-strength model failed that test, and no predictions are served.',
        lesson: 'An honest model track record is more useful than an impressive-looking prediction.',
      },
      {
        area: 'AI assistant',
        description:
          'Ask Lineform answers questions about the app’s data in plain English. I wrote its Claude tool loop by hand, and a 30-question evaluation checks that every number in an answer comes from the app’s own data. A pgvector doc search is built and evaluated on its own question set, but is not enabled in the live app.',
        lesson: 'An assistant is only as trustworthy as the data it is allowed to quote.',
      },
    ],
  },
  {
    id: 'triage-agent',
    name: 'Bug Triage Agent',
    tagline: 'AI agents & operations',
    problem:
      'Someone has to read every bug report and decide what kind of ticket it is, how urgent it is and who should own it. Vague reports and duplicates slow that down.',
    constraints:
      'This is a practice project, and I wrote all the sample and test tickets myself. A person has to confirm or correct each answer. A failed run must not lose a ticket or look like a success.',
    implementation:
      'A React form sends tickets to a FastAPI service, which stores them in PostgreSQL. A scheduled Python agent sends each open ticket to Claude with my triage rules. Claude’s only tool is a read-only search for duplicates. A supervisor confirms or corrects the answer on a review page.',
    test: 'I wrote an answer key for my own tickets. It scores type and priority, plus owner and duplicate where they apply. That makes 10 checks for tickets 16 to 18, which were unseen and ran once. Separate automated tests use a fake Claude, and a script breaks the agent in six ways, including a timeout and an outage.',
    stat: { value: '8/10', label: 'checks correct on unseen tickets' },
    takeaway:
      'On three unseen tickets, the agent got 8 of 10 checks right. It missed a duplicate that was worded differently.',
    result:
      'The agent scored 90 of 90 across three runs of the ten tickets I used to write the rules. The unseen score of 8 out of 10 is the more honest number, and three tickets is a very small test.',
    example:
      'The agent got the type wrong on ticket 16. It also missed that ticket 18 was a duplicate, because the two reports used different words for the same problem.',
    tradeoff:
      'I tested an outage with a bad API key. The ticket stayed open and was handled once I restored the key, but the failed run still reported success. Now a run that misses tickets exits with an error, so Kubernetes retries it once and then marks the job failed.',
    next: 'I’d improve the duplicate search so it can match the same problem described in different words, then score it on a new set of unseen tickets. The API would also need a login before real users could rely on it.',
    summary:
      'I built an AI agent that sorts bug reports and feature requests by type, priority and owner. It explains its reasoning, and a person confirms or corrects every answer.',
    role: 'Independent project · made-up sample tickets',
    technologies: ['React', 'JavaScript', 'Python', 'FastAPI', 'PostgreSQL', 'Claude API', 'Docker', 'Kubernetes'],
    liveUrl: 'https://triage-review.onrender.com/',
    sourceUrl: 'https://github.com/Dayshawn21/triage-agent',
    explanationUrl: 'https://github.com/Dayshawn21/triage-agent#how-it-works',
    liveNote:
      'The public demo can take about a minute to wake up. Visitors share it and can see each other’s tickets, so leave out anything private.',
    thumbnail: {
      src: '/thumb-triage-agent.jpg',
      smallSrc: '/thumb-triage-agent-640.jpg',
      width: 920,
      height: 590,
    },
    screenshot: {
      src: '/triage-agent.jpg',
      mobileSrc: '/triage-agent-mobile.jpg',
      alt: 'The review page showing a made-up ticket, New licenses not showing, marked Emergency. Below the report are the agent’s reasoning and its questions for the reporter.',
      caption: 'A sample ticket in the public demo, December 2026.',
      width: 1200,
      height: 750,
      mobileWidth: 780,
      mobileHeight: 1280,
    },
    pipeline: [
      {
        name: 'Submit',
        icon: 'screen',
        technology: 'React + FastAPI',
        heading: 'Save each report once.',
        description:
          'The form gives every new ticket its own ID. The database refuses a second ticket with that ID, so sending the form twice saves one report.',
      },
      {
        name: 'Schedule',
        icon: 'calendar',
        technology: 'Kubernetes CronJob',
        heading: 'Start the agent on a timer.',
        description:
          'On my laptop, a Kubernetes CronJob starts the agent every 30 minutes during weekday work hours. The public demo uses a Render cron job instead.',
      },
      {
        name: 'Triage',
        icon: 'model',
        technology: 'Python + Claude',
        heading: 'Sort the ticket.',
        description:
          'Claude applies my written rules and can search other tickets for duplicates. It can’t change any data.',
      },
      {
        name: 'Checks',
        icon: 'check',
        technology: 'Python',
        heading: 'Reject a bad answer.',
        description:
          'Code checks each answer before saving it. If one fails, the agent tells Claude what was wrong and asks again. After two bad answers, the ticket goes to a person.',
      },
      {
        name: 'Review',
        icon: 'layers',
        technology: 'React + PostgreSQL',
        heading: 'Let a person decide.',
        description:
          'A supervisor can fix the type, priority or owner before confirming. Later runs can’t overwrite a confirmed answer.',
      },
    ],
    decisions: [
      {
        area: 'Failure handling',
        description:
          'The agent saves an answer before it marks the ticket done, so a crash between the two leaves the ticket open for the next run. After three failures in a row, it stops calling Claude. The review page warns when a ticket has waited more than 45 minutes during work hours.',
        lesson: 'A run that misses work but reports success is worse than a crash, because nobody looks.',
      },
      {
        area: 'Triage rules',
        description:
          'The rules live in a plain text prompt, and I rerun all the tickets after each change. One new owner rule was too broad and dropped the score from 89 to 84 out of 90. Rewriting it brought the score to 90.',
        lesson: 'Fixing one ticket can break another, so every rule change needs a full rerun.',
      },
      {
        area: 'Limited access',
        description:
          'The agent has one tool, and it only reads. Python writes the results to the database, and only a person can confirm them.',
        lesson: 'Give an agent the least access that still lets it do the job.',
      },
      {
        area: 'Public demo',
        description:
          'The demo has no login, so it limits visitors to 20 tickets a day in total and caps the length of each description. It clears visitor tickets every night and restores the samples.',
        lesson: 'An open demo needs limits on cost and on what strangers can leave behind.',
      },
    ],
  },
];

export interface Experience {
  employer: string;
  role: string;
  period: string;
  metrics: [string, string][];
  introduction: string;
  work: {
    name: string;
    context: string;
    technologies: string;
    highlights: string[];
  }[];
}

export const experience: Experience[] = [
  {
    employer: 'Visualutions',
    metrics: [
      ['5 years', 'Healthcare engineering'],
      ['400+', 'Saber users'],
      ['50', 'Saber tenants'],
      ['230+', 'REST endpoints integrated'],
    ],
    role: 'Front-End Developer',
    period: 'November 2021 – October 2026',
    introduction:
      'I built React and TypeScript applications for healthcare analytics, compliance and practice management. I worked with customers and backend engineers to define requirements and helped move changes through testing into production.',
    work: [
      {
        name: 'Saber',
        context: 'Healthcare analytics & compliance',
        technologies: 'React / TypeScript',
        highlights: [
          'Owned the front end of a 30-module application serving 400+ users across 50 tenants, working with one backend developer. I set the architecture, conventions and code-quality standards, and wrote the end-to-end and integration tests.',
          'Built 55+ reusable UI components and an 18-rule validation framework shared by all 30 modules, and integrated 230+ REST API endpoints behind OIDC single sign-on.',
          'Implemented permission-driven navigation for 50+ access controls, live progress updates with SignalR and Redux, and streaming exports so 100K+ row reports download without overloading browser memory.',
        ],
      },
      {
        name: 'VisDental',
        context: 'Dental practice platform · 100+ dental offices',
        technologies: 'React / Redux Toolkit',
        highlights: [
          'One of four original front-end developers, joining before launch and participating in analyst-led calls with customers.',
          'Stopped staff overwriting each other’s edits on appointment and patient-record screens by building the front end of a SignalR live-update and conflict-warning fix.',
          'Built report pages with shared filter, table, and CSV export components, plus role-based admin pages for users, locations, providers, fee schedules, and insurance plans.',
          'Built the UI for three federal UDS clinical measures tables and four-payer coordination of benefits, behind a feature flag.',
        ],
      },
      {
        name: 'Beacon',
        context: 'Practice management · Front-end & back-end',
        technologies: 'Blazor / C# / .NET / SQL Server',
        highlights: [
          'Built both front-end and back-end features for a practice-management module within a 15-contributor solution, working with Entity Framework and SQL Server.',
          'Aligned menu visibility with route authorization, added access-behavior tests, and independently implemented a versioned EDI encoder.',
        ],
      },
    ],
  },
];

export const processSteps = [
  {
    question: 'What must always be true?',
    story:
      'For Front Desk Board, “prevent double-booking” had to cover two receptionists seeing the same opening. I turned it into a testable rule. Even if both confirm at the same moment, only one visit can occupy the chair.',
    link: 'See the concurrency test',
    href: '/projects/front-desk-board/#evaluation',
  },
  {
    question: 'What did the score miss?',
    story:
      'One synthetic claim needed a correction. The model chose correctly, but the screen still displayed an appeal deadline even though the claim had no appeal rights. I changed the deadline logic so the screen and recommendation agree.',
    link: 'Review the failure cases',
    href: '/projects/claim-denial-helper/#evaluation',
  },
  {
    question: 'What slows down after release?',
    story:
      'When a Lineform endpoint timed out, I traced it to a database query that ran once for every item in a list. I batched those reads and moved heavy report builds into scheduled jobs. I also check daily for feeds that have stopped updating.',
    link: 'See the query fix',
    href: '/projects/lineform/#lineform-decision-1',
  },
];

export const skills = [
  ['Frontend engineering', 'React, TypeScript, JavaScript, Blazor, Redux Toolkit', 'Next.js, TanStack Query'],
  [
    'Backend and APIs',
    'REST API integration, C#, OIDC, SignalR',
    'Python, FastAPI, SQLAlchemy, ASP.NET Core, Entity Framework Core',
  ],
  [
    'AI and machine learning',
    '',
    'Claude API, tool calling, structured outputs, human review, AI evaluations, XGBoost',
  ],
  [
    'Data engineering',
    'Reporting, data validation, streaming exports',
    'PostgreSQL, scheduled pipelines, normalization, entity resolution, model evaluation',
  ],
  [
    'Cloud and delivery',
    'Azure DevOps, Azure App Service setup, automated integration and end-to-end tests',
    'AWS, GitHub Actions, CI/CD, Playwright, deployment and feed monitoring',
  ],
];

export type RolePageSlug = 'frontend' | 'full-stack' | 'ai';

export interface TailoredHighlight {
  kind: 'Production (Visualutions)' | 'Side project';
  text: string;
}

export interface TailoredPage {
  slug: RolePageSlug;
  navLabel: string;
  eyebrow: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  seeking: string;
  startHereSlug: string;
  startHereReason: string;
  focusSkills: string[];
  highlights: TailoredHighlight[];
  shareIntro: string;
}

export const rolePages: TailoredPage[] = [
  {
    slug: 'frontend',
    navLabel: 'Front-End & Healthcare',
    eyebrow: 'Front-End & Healthcare Engineering',
    title: 'Front-end architecture for complex healthcare workflows',
    metaTitle: 'Front-End & Healthcare Engineering',
    metaDescription:
      'Dayshawn Terry — five years building production healthcare software in React and TypeScript at Visualutions (owned Saber’s front-end architecture; one of four original front-end developers on VisDental), paired with accessible full-stack projects.',
    intro:
      'I spent five years at Visualutions building healthcare software in React and TypeScript. I owned the front-end architecture of Saber, used by 400+ people across 50 tenants, and was one of four original front-end developers on VisDental, used by 100+ dental offices.',
    seeking: 'Open to Senior Front-End, UI Architecture, and HealthTech Software Engineer roles, onsite or remote.',
    startHereSlug: 'front-desk-board',
    startHereReason:
      'Start with Front Desk Board (built with Claude Code) to see TanStack Query server state, pure-function scheduling rules, and 752 unit + 98 Playwright tests with axe accessibility checks in CI.',
    focusSkills: [
      'React & TypeScript',
      '55+ shared components',
      '50+ role-based access controls',
      'Streaming 100K+ row exports',
      'SignalR conflict warnings',
      'Playwright & WCAG AA',
    ],
    highlights: [
      {
        kind: 'Production (Visualutions)',
        text: 'Owned the front-end architecture of Saber, a 30-module healthcare analytics and compliance application for 400+ users across 50 tenants.',
      },
      {
        kind: 'Production (Visualutions)',
        text: 'Built 55+ shared components and an 18-rule validation framework used by all 30 modules, and integrated 230+ REST API endpoints.',
      },
      {
        kind: 'Production (Visualutions)',
        text: 'Built permission admin screens enforcing 50+ access controls, streaming exports for 100K+ row reports, and live progress updates with SignalR and Redux.',
      },
      {
        kind: 'Production (Visualutions)',
        text: 'One of 4 original front-end developers on VisDental (100+ dental offices); built the front end of a SignalR edit-conflict fix, four-payer coordination of benefits, and three federal UDS clinical measures tables.',
      },
    ],
    shareIntro:
      'Dayshawn Terry — Front-End & Healthcare Software Engineer (5 years production React/TypeScript at Visualutions: owned Saber’s front-end architecture for 400+ users/50 tenants; one of 4 original front-end developers on VisDental for 100+ offices):',
  },
  {
    slug: 'full-stack',
    navLabel: 'Full-Stack',
    eyebrow: 'Full-Stack Engineering',
    title: 'End-to-end delivery from database schema to user interface',
    metaTitle: 'Full-Stack Engineering',
    metaDescription:
      'Dayshawn Terry — five years of production React and TypeScript at Visualutions, including about a year alongside C#/.NET and SQL Server, plus independent projects in FastAPI, PostgreSQL, and ASP.NET Core.',
    intro:
      'I have five years of production React and TypeScript at Visualutions, including about a year doing both front-end and back-end work in Blazor, C#/.NET, and SQL Server. In my own projects I build with FastAPI and PostgreSQL, and I directed and reviewed an AI-built ASP.NET Core API.',
    seeking: 'Open to Full-Stack Software Engineer roles owning features across APIs, databases, and the front end.',
    startHereSlug: 'front-desk-board',
    startHereReason:
      'Start with Front Desk Board (built with Claude Code) to see a React/TypeScript client paired with a C#/.NET 10 API (319 xUnit tests) that accepts one booking in a ten-request concurrency test.',
    focusSkills: [
      'React & TypeScript',
      'C# / ASP.NET Core (.NET 10)',
      'Python / FastAPI',
      'PostgreSQL & SQL Server',
      '230+ REST API integrations',
      'CI testing & query tuning',
    ],
    highlights: [
      {
        kind: 'Production (Visualutions)',
        text: 'Integrated 230+ REST API endpoints across Saber’s 30 modules and built streaming exports for 100K+ row reports.',
      },
      {
        kind: 'Production (Visualutions)',
        text: 'Built both front-end and back-end features for a Blazor/C#/.NET practice-management module on Beacon in a 15-contributor solution with Entity Framework and SQL Server (about a year of C#/.NET and SQL Server experience).',
      },
      {
        kind: 'Production (Visualutions)',
        text: 'Independently implemented a versioned EDI encoder for healthcare data exchange on Beacon.',
      },
      {
        kind: 'Side project',
        text: 'Built Front Desk Board’s scheduling UI (with Claude Code) and directed/reviewed its AI-built C#/.NET 10 API (319 xUnit tests), plus Lineform’s FastAPI/PostgreSQL pipeline (24 scheduled jobs, ~8,700 tests).',
      },
    ],
    shareIntro:
      'Dayshawn Terry — Full-Stack Software Engineer (5 years production React/TypeScript at Visualutions including ~1 year with C#/.NET and SQL Server, plus independent FastAPI, PostgreSQL, and ASP.NET Core projects):',
  },
  {
    slug: 'ai',
    navLabel: 'AI & Forward Deployed',
    eyebrow: 'AI & Forward Deployed Engineering',
    title: 'Grounded AI workflows with evaluations and human review',
    metaTitle: 'AI & Forward Deployed Engineering',
    metaDescription:
      'Dayshawn Terry — five years of healthcare engineering at Visualutions (including joining analyst-led calls with customers) paired with independent Claude API workflows, tool calling, spend caps, and held-out evaluations.',
    intro:
      'I have five years of healthcare engineering experience, including joining analyst-led calls with customers, paired with independent Claude API systems built around deterministic verification, spend caps, and held-out evaluations.',
    seeking: 'Open to AI Engineer and Forward Deployed Software Engineer roles turning messy operational workflows into reliable software.',
    startHereSlug: 'claim-denial-helper',
    startHereReason:
      'Start with Claim Denial Helper (built with Claude Code) to inspect how code verifies every policy citation and date calculation (12 of 13 actions and 9 of 13 full citations on held-out synthetic cases), then explore Ask Lineform (26 of 30 eval cases on 2026-11-29).',
    focusSkills: [
      'Claude API & tool calling',
      'Held-out eval suites',
      'Deterministic citation checks',
      'Spend caps & input validation',
      'Human-in-the-loop review',
      'Analyst-led customer calls',
    ],
    highlights: [
      {
        kind: 'Production (Visualutions)',
        text: 'One of 4 original front-end developers on VisDental (100+ dental offices), joining analyst-led calls with customers.',
      },
      {
        kind: 'Production (Visualutions)',
        text: 'Owned front-end architecture for Saber (30 modules, 400+ users, 50 tenants) in a regulated PHI environment—never using PHI with AI coding tools.',
      },
      {
        kind: 'Side project',
        text: 'Built Claim Denial Helper with Claude Code (replayed synthetic Medicare runs, 12 of 13 expected actions and 9 of 13 full evidence citations on held-out cases).',
      },
      {
        kind: 'Side project',
        text: 'Built Ask Lineform with Claude Code (Claude API assistant with six tools, input checks, spend caps; passed 26 of 30 eval cases on 2026-11-29) and Front Desk Board’s Claude booking assist (50 of 51 eval cases).',
      },
    ],
    shareIntro:
      'Dayshawn Terry — AI & Forward Deployed Software Engineer (5 years of healthcare engineering at Visualutions, including analyst-led customer calls, plus grounded Claude API workflows with held-out evaluations):',
  },
];

export const openInterviewDemos = [
  {
    id: 'front-desk-board',
    eyebrow: 'Live app · fictional office, fake data · built with Claude Code',
    title: 'Book and move visits on Front Desk Board',
    description:
      'Try role-based views, booking validation, and conflict warnings on a fictional dental schedule. In an automated ten-request concurrency test, the C#/.NET 10 API accepted one booking.',
    actionLabel: 'Open Front Desk Board',
    actionUrl: 'https://front-desk-board.vercel.app/',
    studyLabel: 'Read concurrency test',
    studyHref: '/projects/front-desk-board/#evaluation',
  },
  {
    id: 'claim-denial-helper',
    eyebrow: 'Replay demo · saved synthetic runs · built with Claude Code',
    title: 'Inspect saved Claim Denial Helper runs',
    description:
      'Step through replayed synthetic Original Medicare (L39240) runs showing the recommended action, policy criterion, and record fields behind each decision (12 of 13 expected actions on held-out cases).',
    actionLabel: 'Open replay demo',
    actionUrl: 'https://claim-denial-helper.vercel.app/',
    studyLabel: 'Inspect held-out eval',
    studyHref: '/projects/claim-denial-helper/#evaluation',
  },
  {
    id: 'lineform',
    eyebrow: 'Live app · 8+ data providers',
    title: 'Explore Lineform and Ask Lineform',
    description:
      'Browse stored match analysis, model track records, and Ask Lineform (built with Claude Code)—a Claude API assistant with six tools and spend caps that passed 26 of 30 eval cases on 2026-11-29.',
    actionLabel: 'Open Lineform',
    actionUrl: 'https://sportapp-web-7v3r.onrender.com/#/',
    studyLabel: 'Read query fix & decisions',
    studyHref: '/projects/lineform/#lineform-decision-1',
  },
] as const;

export const careerTimeline = [
  {
    year: '2012',
    title: 'B.A., Computer Investigation and Criminal Justice',
    detail: 'St. Ambrose University (2012), including nine computer science courses.',
  },
  {
    year: 'Feb 2014 – Oct 2021',
    title: 'Parole Officer II, Texas Department of Criminal Justice',
    detail: 'High-stakes judgment, compliance rules, and clear communication under pressure.',
  },
  {
    year: 'Nov 2021 – Oct 2026',
    title: 'Front-End Developer, Visualutions',
    detail:
      'Owned front-end architecture for Saber (30 modules, 400+ users, 50 tenants), joined VisDental before launch (100+ dental offices), and built both front-end and back-end features in Blazor/C#/.NET plus a versioned EDI encoder on Beacon.',
  },
  {
    year: '2026',
    title: 'Independent Full-Stack & AI Engineering',
    detail:
      'Built Front Desk Board (752 unit + 98 Playwright tests; C#/.NET 10 API with 319 xUnit tests), Lineform + Ask Lineform (24 scheduled jobs, ~8,700 tests, 26 of 30 eval cases on 2026-11-29), Claim Denial Helper, and Bug Triage Agent.',
  },
] as const;
