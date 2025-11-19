import Link from "next/link";

const featureHighlights = [
  {
    title: "Daily Live Bilingual Classes",
    description:
      "Top faculties stream high-energy concept sprints and mock drills in both Hindi and English, so you stay sharp no matter your language preference.",
    points: [
      "30+ interactive sessions every month",
      "Concept recap reels delivered to your phone nightly",
      "Dedicated doubt-warmer before every live class",
    ],
    accent: "from-cyan-400/40 to-cyan-600/10 border-cyan-400/40",
  },
  {
    title: "Mentor Loop & Accountability Pods",
    description:
      "A tight feedback loop ensures you never fall behind. Mentors track your targets, host weekly clinics, and bring peers into micro pods for accountability.",
    points: [
      "1:1 performance review every Sunday evening",
      "Mentor-led WhatsApp sprint updates and nudges",
      "Confidence labs for interview posture and presence",
    ],
    accent: "from-emerald-400/40 to-emerald-500/10 border-emerald-300/40",
  },
  {
    title: "Full-Stack SSC GD Readiness",
    description:
      "Synchronised academics, CBT mastery, and physical readiness. Every module is mapped to the official SSC GD exam blueprint with progressive intensity.",
    points: [
      "Adaptive CBT mocks with instant analytics dashboard",
      "Daily GK capsules fused with policing scenarios",
      "Physical drill tracker aligned to CAPF requirements",
    ],
    accent: "from-indigo-400/40 to-sky-500/10 border-indigo-300/40",
  },
];

const programRoadmap = [
  {
    phase: "Weeks 1 – 3",
    focus: "Foundation Reset",
    outcome: "Concept mastery across GK, reasoning, arithmetic, and current affairs.",
  },
  {
    phase: "Weeks 4 – 7",
    focus: "Speed & Accuracy Engine",
    outcome: "Timed sectionals, mixed question banks, and mentor-led sprint reviews.",
  },
  {
    phase: "Weeks 8 – 10",
    focus: "CBT + Physical Drill Fusion",
    outcome: "Full-length CBT mocks, CAPF-standard physical routines, situational judgement clinics.",
  },
  {
    phase: "Weeks 11 – 13",
    focus: "Interview & Mindset Lab",
    outcome: "Panel simulations, stress management stack, micro-learning boosters for last-mile polish.",
  },
];

const metrics = [
  {
    label: "Learners cleared SSC GD 2024",
    value: "92%",
    detail: "Verified cohort success rate across 1,200+ aspirants.",
  },
  {
    label: "Average score bump after 6 weeks",
    value: "+38",
    detail: "Mean improvement across CBT mock analytics.",
  },
  {
    label: "Mentor touchpoints per leaner / month",
    value: "16",
    detail: "Pod reviews, 1:1s, and proactive nudges combined.",
  },
];

const testimonials = [
  {
    name: "Ravi Kumar",
    badge: "SSC GD Constable 2024",
    quote:
      "The mentor-loop kept me consistent. Every week I knew exactly what to fix, and the CBT dashboard showed the impact instantly.",
  },
  {
    name: "Aditi Sharma",
    badge: "CAPF Trainee",
    quote:
      "Live bilingual classes meant my doubts vanished in real time. The physical drill tracker gave me the confidence to ace PET on day one.",
  },
];

const faqs = [
  {
    question: "Is the program suitable for first-time SSC GD aspirants?",
    answer:
      "Yes. We start with a foundation reset module, provide bilingual concepts, and pair you with a mentor who personalises the pace to your baseline.",
  },
  {
    question: "How are the live sessions scheduled?",
    answer:
      "Live classes run six days a week at 6:30am and 7:30pm IST. Recordings, recap reels, and quizzes are available inside your Careersure dashboard within two hours.",
  },
  {
    question: "Do you cover physical and medical readiness?",
    answer:
      "Absolutely. Physical drills, injury-prevention warmups, and CAPF-standard assessment templates are baked into Weeks 8–10 with real-time logging.",
  },
  {
    question: "What happens after enrollment?",
    answer:
      "You receive instant dashboard access, cohort orientation invites, and baseline assessments so mentors can map your 90-day journey within 48 hours.",
  },
];

export default function Home() {
  return (
    <div className="relative overflow-x-hidden pb-24">
      <DecorativeAura />
      <main className="relative mx-auto flex w-full max-w-6xl flex-col gap-24 px-6 pt-20 sm:px-10 md:px-12">
        <Hero />
        <FeatureShowcase />
        <Roadmap />
        <MetricsAndVoices />
        <FAQ />
        <FinalCTA />
      </main>
    </div>
  );
}

function Hero() {
  return (
    <section className="relative grid gap-12 rounded-3xl border border-white/10 bg-white/5 p-10 text-white shadow-[0_0_80px_rgba(12,46,94,0.25)] backdrop-blur-xl md:grid-cols-[1.08fr,1fr] md:p-12">
      <div className="flex flex-col gap-8">
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-cyan-500/20 px-4 py-1 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-200">
            March 2025 Cohort
          </span>
          <div className="flex items-center gap-2 text-sm text-cyan-100/80">
            <span className="inline-block h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            Seats moving fast
          </div>
        </div>
        <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
          Careersure SSC GD Exam Prep Bootcamp
        </h1>
        <p className="max-w-xl text-lg leading-relaxed text-cyan-50/80 sm:text-xl">
          Ignite your 90-day mission to the uniform. Experience the official Careersure ad,
          explore the prep stack that powers 92% success outcomes, and gear up for the most immersive SSC GD journey yet.
        </p>
        <ul className="grid gap-4 text-sm text-white/70 sm:grid-cols-2 sm:text-base">
          {[
            "Live bilingual broadcasts + nightly recap reels",
            "Adaptive CBT mocks with instant improvement loops",
            "Mentor pods for accountability, mindset, and PET readiness",
            "Career-nearing CTA with guaranteed interview simulations",
          ].map((item) => (
            <li key={item} className="flex items-start gap-3">
              <SparkIcon className="mt-1 h-5 w-5 text-cyan-300" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-4">
          <Link
            href="#enroll"
            className="group inline-flex items-center gap-2 rounded-full bg-cyan-400 px-6 py-3 text-base font-semibold text-slate-900 transition hover:bg-cyan-300"
          >
            Secure your spot
            <span className="rounded-full bg-slate-900/10 px-2 py-1 text-xs font-semibold text-slate-900 transition group-hover:bg-slate-900/20">
              Cohort Limit 300
            </span>
          </Link>
          <a
            href="#ad-video"
            className="inline-flex items-center gap-2 rounded-full border border-cyan-300/60 px-6 py-3 text-base font-semibold text-cyan-200 transition hover:border-cyan-200 hover:text-white"
          >
            <PlayIcon className="h-5 w-5" />
            Watch the ad experience
          </a>
        </div>
      </div>
      <div id="ad-video" className="relative">
        <div className="pointer-events-none absolute inset-[-20%] rounded-[48px] bg-cyan-400/10 blur-3xl" />
        <div className="relative overflow-hidden rounded-[32px] border border-white/15 bg-slate-900/50 shadow-2xl ring-1 ring-white/10">
          <div className="absolute inset-0 bg-gradient-to-tr from-cyan-400/10 via-transparent to-transparent" />
          <video
            className="relative aspect-video w-full"
            src="/careersure-ad.mp4"
            autoPlay
            loop
            muted
            playsInline
            controls
            poster="/ad-video-poster.png"
          />
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-white/50 sm:text-sm">
          <span>Runtime · 28s | Format · Full HD (1080p)</span>
          <span>Optimised for Vercel Edge Delivery</span>
        </div>
      </div>
    </section>
  );
}

function FeatureShowcase() {
  return (
    <section className="space-y-10">
      <header className="max-w-2xl">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-200/70">Why Careersure Works</p>
        <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">Everything you need to dominate SSC GD 2025</h2>
        <p className="mt-4 text-base text-cyan-50/80 sm:text-lg">
          Careersure fuses storytelling, accountability, and analytics-first prep. Explore the engine powering our success rate.
        </p>
      </header>
      <div className="grid gap-8 md:grid-cols-3">
        {featureHighlights.map((feature) => (
          <article
            key={feature.title}
            className={`group relative flex h-full flex-col gap-6 rounded-3xl border bg-gradient-to-br ${feature.accent} p-6 text-white transition hover:-translate-y-1 hover:border-white/60`}
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10 text-cyan-200">
                <SparkIcon className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold">{feature.title}</h3>
            </div>
            <p className="text-sm leading-relaxed text-white/70">{feature.description}</p>
            <ul className="space-y-3 text-sm text-white/60">
              {feature.points.map((point) => (
                <li key={point} className="flex items-start gap-2 rounded-xl bg-white/5 px-3 py-2 text-left shadow-inner shadow-slate-900/30">
                  <span className="mt-1 inline-flex h-2 w-2 flex-none rounded-full bg-cyan-300" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <div className="h-px w-full bg-white/10" />
            <div className="text-xs uppercase tracking-[0.4em] text-white/40">Backed by cohort data</div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Roadmap() {
  return (
    <section className="rounded-3xl border border-white/10 bg-slate-900/40 p-8 shadow-[0_0_60px_rgba(6,27,52,0.35)] sm:p-10 md:px-16 md:py-12">
      <header className="mb-12 max-w-2xl text-cyan-50/80">
        <p className="text-sm uppercase tracking-[0.3em] text-emerald-200/70">Bootcamp Timeline</p>
        <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">Your 90-day mission map</h2>
        <p className="mt-4 text-base">
          Each phase compounds skills, stamina, and exam temperament. Mentor pods keep the intensity calibrated as you move from foundation to final polish.
        </p>
      </header>
      <div className="grid gap-10 md:grid-cols-2">
        {programRoadmap.map((stage) => (
          <article
            key={stage.phase}
            className="relative rounded-3xl border border-white/10 bg-slate-900/60 p-6 text-white shadow-inner shadow-cyan-500/5 transition hover:border-cyan-300/70"
          >
            <div className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-200/70">{stage.phase}</div>
            <h3 className="mt-4 text-2xl font-semibold">{stage.focus}</h3>
            <p className="mt-4 text-sm leading-relaxed text-white/70">{stage.outcome}</p>
            <div className="mt-6 h-px w-full bg-white/10" />
            <p className="mt-3 text-xs text-white/40">Live reviews every Sunday | Analytics drop every Wednesday</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function MetricsAndVoices() {
  return (
    <section className="grid gap-12 lg:grid-cols-[1.2fr,0.9fr]">
      <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900/60 to-slate-900/20 p-8 text-white shadow-[0_0_80px_rgba(10,55,102,0.35)] sm:p-10">
        <header className="mb-8">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-200/70">Data Snapshot</p>
          <h2 className="mt-2 text-3xl font-semibold">We coach, measure, and celebrate your win rate</h2>
          <p className="mt-3 text-sm text-white/70">
            Built-in analytics show the impact of every sprint. Expect real-time mentor nudges and battle-tested improvements week after week.
          </p>
        </header>
        <div className="grid gap-6 sm:grid-cols-3">
          {metrics.map((metric) => (
            <div key={metric.label} className="rounded-2xl border border-white/10 bg-white/5 p-5 text-center shadow-inner shadow-slate-900/40">
              <div className="text-4xl font-semibold text-cyan-200">{metric.value}</div>
              <p className="mt-2 text-sm font-semibold text-white">{metric.label}</p>
              <p className="mt-2 text-xs text-white/60">{metric.detail}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-6 rounded-3xl border border-white/10 bg-slate-900/50 p-8 text-white shadow-[0_0_60px_rgba(6,29,58,0.45)] sm:p-10">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-emerald-200/70">Learner Stories</p>
          <h3 className="mt-3 text-2xl font-semibold">From the cohort frontline</h3>
        </div>
        <div className="space-y-6">
          {testimonials.map((item) => (
            <blockquote key={item.name} className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-inner shadow-slate-900/40">
              <div className="flex items-center gap-3 text-sm">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-cyan-400/20 text-base font-semibold text-cyan-100">
                  {item.name
                    .split(" ")
                    .map((chunk) => chunk[0])
                    .join("")}
                </div>
                <div>
                  <div className="font-semibold text-white">{item.name}</div>
                  <div className="text-xs uppercase tracking-widest text-cyan-100/70">{item.badge}</div>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-white/70">&ldquo;{item.quote}&rdquo;</p>
            </blockquote>
          ))}
        </div>
        <div className="text-xs text-white/40">
          Verified reviews sourced from Careersure alumni network · Updated November 2024
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  return (
    <section className="rounded-3xl border border-white/10 bg-slate-900/40 p-8 shadow-[0_0_60px_rgba(6,27,52,0.35)] sm:p-10">
      <header className="mb-10 max-w-2xl">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-200/70">Questions?</p>
        <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">We have you covered</h2>
        <p className="mt-4 text-sm text-white/70">
          Don’t see your question? Ping the mentor desk directly from the dashboard and receive a response inside four working hours.
        </p>
      </header>
      <div className="space-y-6">
        {faqs.map((faq) => (
          <details
            key={faq.question}
            className="group rounded-2xl border border-white/10 bg-white/[0.04] p-6 text-white transition hover:border-cyan-200/80"
          >
            <summary className="flex cursor-pointer items-center justify-between gap-4 text-lg font-semibold text-white marker:hidden">
              <span>{faq.question}</span>
              <span className="text-sm text-cyan-100 transition group-open:rotate-45">+</span>
            </summary>
            <p className="mt-4 text-sm leading-relaxed text-white/70">{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section
      id="enroll"
      className="overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-500/15 via-transparent to-emerald-400/10 p-[1px] shadow-[0_0_80px_rgba(12,48,84,0.45)]"
    >
      <div className="relative rounded-[calc(1.5rem-1px)] bg-slate-950/80 px-8 py-12 sm:px-14 sm:py-16">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(56,189,248,0.2),transparent_45%),radial-gradient(circle_at_80%_0%,rgba(16,185,129,0.2),transparent_40%)]" />
        <div className="relative flex flex-col gap-6 text-white lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl space-y-4">
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-200/70">March 2025 Cohort</p>
            <h2 className="text-3xl font-semibold sm:text-4xl">Secure your Careersure seat today</h2>
            <p className="text-base text-white/70 sm:text-lg">
              Enrollment closes 14 February 2025 or when 300 seats fill, whichever comes first. EMI plans begin at ₹1,499/month with 0% interest.
            </p>
            <div className="flex flex-wrap items-center gap-3 text-xs text-white/40">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1">
                <SparkIcon className="h-4 w-4 text-cyan-200" />
                Includes PET readiness blueprint
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1">
                <SparkIcon className="h-4 w-4 text-cyan-200" />
                SSC GD 2024 paper analysis compendium
              </span>
            </div>
          </div>
          <div className="flex flex-col gap-4 rounded-2xl border border-white/15 bg-white/5 p-6 text-center shadow-inner shadow-slate-900/60">
            <div className="text-sm font-semibold text-cyan-100/80">Early action bonus until 5 Jan</div>
            <div className="text-4xl font-semibold text-white">Save ₹2,000</div>
            <p className="text-xs text-white/60">Auto-applied at checkout</p>
            <a
              href="https://careersure.com/ssc-gd"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-cyan-300"
            >
              Apply via Careersure Dashboard
            </a>
            <a
              href="mailto:mentors@careersure.com"
              className="text-xs font-semibold text-cyan-200 transition hover:text-white"
            >
              Talk to a program advisor ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function DecorativeAura() {
  return (
    <div aria-hidden className="pointer-events-none">
      <div className="absolute left-[-20%] top-[-15%] h-[480px] w-[480px] rounded-full bg-cyan-400/15 blur-[120px]" />
      <div className="absolute right-[-10%] top-[10%] h-[360px] w-[360px] rounded-full bg-emerald-400/10 blur-[120px]" />
      <div className="absolute -bottom-20 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-indigo-500/20 blur-[160px]" />
    </div>
  );
}

function SparkIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 2v4" />
      <path d="M12 18v4" />
      <path d="M4.93 4.93l2.83 2.83" />
      <path d="M16.24 16.24l2.83 2.83" />
      <path d="M2 12h4" />
      <path d="M18 12h4" />
      <path d="M4.93 19.07l2.83-2.83" />
      <path d="M16.24 7.76l2.83-2.83" />
      <circle cx="12" cy="12" r="4" />
    </svg>
  );
}

function PlayIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M8 5.14a1 1 0 0 1 1.52-.85l8 5.36a1 1 0 0 1 0 1.7l-8 5.36A1 1 0 0 1 8 15.86V5.14Z" />
    </svg>
  );
}

