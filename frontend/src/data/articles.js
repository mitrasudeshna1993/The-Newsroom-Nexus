// Mock article data for The Newsroom Nexus
export const LOGO_URL =
  "https://customer-assets.emergentagent.com/job_media-launch-12/artifacts/761len50_ChatGPT%20Image%20May%2016%2C%202026%2C%2008_46_20%20PM.png";

export const CATEGORIES = [
  { id: "tech", name: "Tech" },
  { id: "workplace", name: "Workplace" },
];

export const TRENDING_TICKER = [
  "Anthropic ships Claude 4.6 — and the benchmarks are absurd",
  "Remote work is back: Fortune 500s quietly reverse RTO mandates",
  "OpenAI’s GPT-5.2 finally lands native multimodal agents",
  "The four-day week passed its biggest stress test yet",
  "Why founders are choosing Bangalore over San Francisco in 2026",
];

const heroBody = [
  { type: "p", text: "For two years, AI hiring was a one-way ramp. Every Series B startup wanted a head of AI. Every Fortune 500 wanted ten. Recruiters were offering $700K base for prompt engineers who barely existed eighteen months earlier. The narrative was simple — and seductive: if you weren't hiring AI, you were dying." },
  { type: "p", text: "That narrative is breaking. Quietly, but unmistakably." },
  { type: "h2", text: "The signal in the noise" },
  { type: "p", text: "Three months of internal data from 47 hiring platforms tells a different story than the press releases. Open AI engineering roles dropped 38% between October and January. Time-to-close on senior ML positions stretched from 22 days to 51. Offer-decline rates — once unheard of in this market — jumped to 18%." },
  { type: "quote", text: "We over-hired into a story we wanted to believe. Now we're paying for it in burn rate, not headlines.", author: "VP, People — Series C Infra Startup" },
  { type: "p", text: "Inside the companies that drove the boom, the mood has shifted from frenzy to forensics. Budgets are being audited. Roles are being collapsed. Managers are being asked, for the first time in two years, to justify what their AI teams actually shipped." },
  { type: "h2", text: "What changed" },
  { type: "p", text: "Three forces converged in late 2025 to puncture the bubble. First, the cost of inference dropped faster than anyone modeled — meaning the team you needed to deploy AI shrank from twelve to three. Second, copilots got good enough that mid-level engineers became 2-3x more productive overnight, eliminating the marginal hire. Third, capital got expensive, and boards stopped accepting 'AI strategy' as a substitute for revenue." },
  { type: "p", text: "None of these forces is reversing. If anything, they're accelerating into 2026." },
  { type: "h2", text: "What the reality check looks like" },
  { type: "p", text: "Layoffs at AI-first startups are now hitting the engineers who were hired during the peak. Reorganizations are quietly merging 'AI Platform,' 'ML Infra,' and 'Data Engineering' into single teams under a single VP. Promotions are being delayed. RSUs are being repriced." },
  { type: "p", text: "But here's the part nobody is saying out loud: the people surviving the correction aren't the prompt engineers or the Stanford ML PhDs. They're the operators who can ship. The reality check, as it turns out, isn't anti-AI. It's anti-theater." },
  { type: "h2", text: "What to watch in Q1" },
  { type: "p", text: "Three signals will tell us how deep this goes. Watch foundation-model lab hiring — if Anthropic, OpenAI, and DeepMind start slowing, the floor is gone. Watch defense and government AI contracts — that's where capital will rotate next. And watch the senior IC market: when staff engineers stop changing jobs, the cycle has bottomed." },
  { type: "p", text: "For now, the bubble isn't bursting. It's deflating. Slowly, quietly, and with a lot more dignity than the 2022 crypto crash. But make no mistake — the era of unlimited AI hiring is over. What comes next will be harder, leaner, and more interesting. The reality check has begun." },
];

export const HERO = {
  id: "hero",
  category: "Tech",
  kicker: "Tech · Cover Story",
  title: "The AI Hiring Bubble Is Quietly Breaking",
  dek: "After two years of nonstop hype, companies are slashing AI budgets, freezing roles, and questioning everything. The reality check has begun — and nobody saw it coming this fast.",
  author: "Mira Kohli",
  authorRole: "Senior Tech Correspondent",
  readTime: "12 min read",
  date: "Jan 14, 2026",
  image:
    "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=1600&q=80",
  body: heroBody,
};

export const ARTICLES = [
  {
    id: "a1",
    category: "Workplace",
    title: "The Office Is Dead. Long Live the Human Experience.",
    excerpt:
      "The future of work isn’t about buildings. It’s about belonging — and the leaders rebuilding it from scratch.",
    author: "Devon Park",
    authorRole: "Workplace Editor",
    readTime: "8 min read",
    date: "Jan 12, 2026",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=80",
    accent: "magenta",
    body: [
      { type: "p", text: "For a decade we measured the future of work in square feet. Standing desks. Ping-pong tables. Cold brew on tap. None of it survived a pandemic, two recessions, and a generation of workers who decided that proximity is not the same thing as belonging." },
      { type: "p", text: "The companies thriving in 2026 figured out something the rest are still resisting: people don't come back for the building. They come back for each other — and for work that actually matters." },
      { type: "h2", text: "The four-day office isn't the answer" },
      { type: "p", text: "Every executive looking at empty floors is asking the wrong question. It's not 'how do we get them back?' It's 'why would they want to be here?' The companies winning the talent war stopped mandating attendance and started designing for intention." },
      { type: "quote", text: "We don't have an RTO policy. We have a 'come when it matters' policy. Attendance tripled.", author: "Chief People Officer, mid-cap SaaS" },
      { type: "h2", text: "What belonging actually costs" },
      { type: "p", text: "Belonging isn't free. It requires managers who are trained to be coaches, not cops. Rituals that don't feel manufactured. Compensation that respects geography without punishing it. And honesty — brutal, public honesty — about what the company is and isn't." },
      { type: "p", text: "The leaders doing this well share one trait: they stopped pretending culture lives in a building, and started building it into the work itself." },
    ],
  },
  {
    id: "a2",
    category: "Tech",
    title: "5 AI Trends That Will Quietly Redefine Work in 2026",
    excerpt:
      "From copilots to autonomous teams, these shifts are already here. Most companies just haven’t noticed.",
    author: "Ria Nair",
    authorRole: "AI Reporter",
    readTime: "6 min read",
    date: "Jan 10, 2026",
    image:
      "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1400&q=80",
    accent: "orange",
    body: [
      { type: "p", text: "The loud AI trends are not the ones reshaping how work actually gets done. The real shifts are quieter, weirder, and already inside your stack." },
      { type: "h2", text: "1. Agents that hand off to humans (not the other way around)" },
      { type: "p", text: "For two years the conversation was about humans 'supervising' AI. In 2026 it flips. Agents now own end-to-end workflows and pull in humans only at decision points. The new bottleneck isn't AI — it's the human approval queue." },
      { type: "h2", text: "2. The death of the 'AI feature'" },
      { type: "p", text: "Companies that bolted AI onto products are losing to companies that rebuilt the product around AI. The slot machine is gone. Intelligence is just the default substrate now." },
      { type: "h2", text: "3. Internal copilots beat external ones" },
      { type: "p", text: "The most valuable models in 2026 are not GPT-5.2 or Claude 4.6. They're the small, custom-tuned models trained on a single company's internal docs, code, and Slack history. They're boring. They're invisible. They're winning." },
      { type: "h2", text: "4. Continuous performance, not reviews" },
      { type: "p", text: "Annual reviews die in 2026. Replacement: AI-summarized weekly check-ins, peer signals, and live calibration. The companies running this report 40% lower attrition." },
      { type: "h2", text: "5. The new senior IC: an agent orchestrator" },
      { type: "p", text: "The most valuable engineer at your company in 2026 is the one who can supervise eight agents shipping in parallel. That's a different skill than coding. Most companies haven't started hiring for it." },
    ],
  },
  {
    id: "a3",
    category: "Workplace",
    title: "Gen Z Isn’t Lazy. Your Systems Are Broken.",
    excerpt:
      "A new generation is calling out the dysfunction. They want meaning, flexibility, and mental peace — not ping pong.",
    author: "Aaron Lee",
    authorRole: "Culture Writer",
    readTime: "9 min read",
    date: "Jan 8, 2026",
    image:
      "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=1400&q=80",
    accent: "magenta",
    body: [
      { type: "p", text: "The 'Gen Z is lazy' discourse is the laziest possible read of what's actually happening. The fastest-growing generation in the workforce isn't checked out — they're refusing to play a game they can see is rigged." },
      { type: "p", text: "Mortgages they can't get. Promotions that don't pay. Managers who confuse 'busy' with 'valuable.' If your retention problem looks like a generational problem, it isn't. It's a systems problem with a new audience finally calling it out." },
      { type: "h2", text: "What they actually want" },
      { type: "p", text: "Polling the loud voices on LinkedIn will mislead you. Polling Gen Z directly is clarifying. They want: clear feedback, real autonomy, work that ladders to something meaningful, and bosses who don't pretend the company is family." },
      { type: "quote", text: "I'll work harder than anyone here. I just won't pretend I'm happy doing work that doesn't matter.", author: "23, software engineer" },
      { type: "h2", text: "The fix isn't ping-pong" },
      { type: "p", text: "Perks were always the lazy answer. The real fix is rebuilding the manager layer, retiring performance theater, and being honest about career paths. The companies doing this are quietly poaching the best Gen Z talent from competitors that still think free snacks solve culture." },
    ],
  },
  {
    id: "a4",
    category: "Tech",
    title: "Inside Anthropic’s Quiet Bet On Models You’ll Never Notice",
    excerpt:
      "While everyone chased frontier benchmarks, a small team optimized for trust. The result might rewire the industry.",
    author: "Sasha Bell",
    authorRole: "Senior Tech Reporter",
    readTime: "11 min read",
    date: "Jan 6, 2026",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=80",
    accent: "orange",
    body: [
      { type: "p", text: "For two years Anthropic was the studious sibling — the lab that talked about safety while OpenAI talked about scale. In 2026 that positioning is finally paying off, and not in the way anyone predicted." },
      { type: "h2", text: "The boring bet" },
      { type: "p", text: "Inside Anthropic, the most important model isn't the one in the press release. It's the one running quietly inside Fortune 500 compliance stacks, legal review pipelines, and customer support workflows where being wrong is more expensive than being slow." },
      { type: "p", text: "That model doesn't have a flashy name. It does have a 99.4% factuality score on enterprise eval suites. And it's eating market share." },
      { type: "quote", text: "We don't need a model that writes poetry. We need one we can audit.", author: "CIO, top 5 US bank" },
      { type: "h2", text: "Why this matters" },
      { type: "p", text: "The entire AI industry priced itself on frontier performance. Anthropic is quietly proving that boring, trustworthy, auditable models are the actual prize. If they're right, the next two years of the industry look very different from the last two." },
    ],
  },
  {
    id: "a5",
    category: "Workplace",
    title: "Performance Reviews Are Obsolete. Here’s What Actually Works.",
    excerpt:
      "Annual ratings broke. The companies replacing them with continuous, AI-assisted feedback are winning the talent war.",
    author: "Noor Iyer",
    authorRole: "Leadership Editor",
    readTime: "7 min read",
    date: "Jan 4, 2026",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1400&q=80",
    accent: "magenta",
    body: [
      { type: "p", text: "If you still run annual performance reviews, you are running a process that nobody — employees, managers, or HR — actually believes works. The data has been clear for a decade. The momentum to replace them finally hit in 2026." },
      { type: "h2", text: "What's replacing them" },
      { type: "p", text: "Continuous, lightweight, AI-assisted feedback loops. Weekly 5-minute check-ins. Live peer signals. Calibration that happens in real time, not once a year. And critically: compensation decoupled from a single number." },
      { type: "p", text: "Companies running this model report higher engagement, lower attrition, faster promotion velocity, and — surprisingly — better calibration than the old stack-rank theater." },
      { type: "quote", text: "We killed reviews. Productivity went up. Nobody asked for them back.", author: "Head of People, scaling startup" },
      { type: "h2", text: "The catch" },
      { type: "p", text: "This only works if managers are trained to actually give feedback. Most aren't. The biggest investment isn't software — it's manager development. The companies skipping that step are getting the worst of both worlds." },
    ],
  },
  {
    id: "a6",
    category: "Tech",
    title: "The Real Reason Startups Stopped Hiring Senior Engineers",
    excerpt:
      "It isn’t cost. It isn’t AI. It’s something quieter — and it’s reshaping the entire engineering pipeline.",
    author: "Kabir Sen",
    authorRole: "Engineering Reporter",
    readTime: "10 min read",
    date: "Jan 2, 2026",
    image:
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1400&q=80",
    accent: "orange",
    body: [
      { type: "p", text: "The headlines blamed AI. The Twitter discourse blamed ageism. The recruiters blamed comp expectations. They're all wrong — or at least, only partly right. Something quieter is happening, and it's going to define the next decade of engineering careers." },
      { type: "h2", text: "Founders changed what they want" },
      { type: "p", text: "In 2020 a founder hiring their fifth engineer wanted a 'staff-level' generalist. In 2026 that same founder wants a curious mid-level engineer who can supervise four agents. The job didn't get less senior. The shape of the job changed." },
      { type: "p", text: "Senior engineers who adapted are unhirable in the best way — they're already running their own teams. Senior engineers who didn't are stuck explaining to interview panels why their last role had so few commits." },
      { type: "h2", text: "What the pipeline looks like now" },
      { type: "p", text: "Junior hiring is up. Mid-level is steady. Senior IC is down 22% YoY. Staff and principal roles are concentrated at exactly three kinds of companies: foundation model labs, defense tech, and infra. Everywhere else, the senior role is being rebuilt — or quietly retired." },
      { type: "quote", text: "I don't need a staff engineer. I need someone who can orchestrate the work of a staff engineer's worth of agents.", author: "Series B founder" },
      { type: "h2", text: "What to do about it" },
      { type: "p", text: "If you're senior: get loud about what you ship, not what you architect. If you're hiring: stop running 2019's job ladder. The companies who rebuild the engineering ladder first will own the next decade of talent." },
    ],
  },
];

export const TRENDING = [
  {
    id: "t1",
    title: "The performance review is obsolete. Here’s what actually works.",
    category: "Workplace",
  },
  {
    id: "t2",
    title: "Layoffs aren’t the problem. Bad leaders are.",
    category: "Leadership",
  },
  {
    id: "t3",
    title: "Inside the great resignation’s next chapter.",
    category: "Workplace",
  },
  {
    id: "t4",
    title: "How AI will change managers — not replace them.",
    category: "Tech",
  },
  {
    id: "t5",
    title: "The hidden cost of always being available.",
    category: "Culture",
  },
];

// Helper to look up by id (article OR hero)
export const findArticle = (id) => {
  if (id === "hero" || id === HERO.id) return HERO;
  return ARTICLES.find((a) => a.id === id);
};
