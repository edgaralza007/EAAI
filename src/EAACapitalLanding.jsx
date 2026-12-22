import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import PageLayout from "./components/PageLayout";
import Section from "./components/Section";
import Container from "./components/Container";
import Eyebrow from "./components/Eyebrow";
import Display from "./components/Display";
import SectionHeader from "./components/SectionHeader";
import Button from "./components/Button";
import Stat from "./components/Stat";
import Reveal from "./components/Reveal";
import ServiceArt from "./components/ServiceArt";

const tracks = [
  {
    label: "Consulting",
    items: [
      "Process Transformation",
      "Product & AI Strategy",
      "Project Management",
      "Creative Execution",
    ],
  },
  {
    label: "Implementation",
    items: [
      "AI Agents",
      "Contact Center Software",
      "Bespoke Applications",
      "Public Websites",
    ],
  },
];

const services = [
  {
    n: "CONSULTING",
    title: "Process Transformation",
    desc: "We find where work gets stuck, then fix it with the right tools and training for your team.",
    art: "process",
  },
    {
    n: "SOLUTION",
    title: "AI Agents",
    desc: "Custom AI agents that handle front and back office tasks around the clock.",
    art: "agents",
  },
  {
    n: "SOLUTION",
    title: "Contact Center Software",
    desc: "Keep every customer conversation in one place, with a contact center system sized for your business.",
    art: "crm",
  },
    {
    n: "SOLUTION",
    title: "Websites",
    desc: "Fast websites that work on any screen, built to rank in search and turn visitors into customers.",
    art: "website",
  },
];

const steps = [
  { n: "01", title: "Discover", desc: "We learn how your company works, agree on results that matter to you, and lay out a plan that delivers results in days or weeks." },
  { n: "02", title: "Design", desc: "We plan AI agents uniquely around your business and the challenges you face." },
  { n: "03", title: "Validate", desc: "We test it on your real data before anything goes live." },
  { n: "04", title: "Enable", desc: "We launch it, document it and train your team to run it on their own. We also offer ongoing maintenance and improvements." },
];

// Each outcome is one sentence split in two: the promise, then how it happens.
const outcomes = [
  { lead: "Win more of the customers who call", rest: "and spend less time on the paperwork that follows." },
  { lead: "Keep customers coming back", rest: "because someone always answers and follows through." },
  { lead: "Cut your costs by 25%", rest: "by taking the busywork off your team's plate." },
];

const stepEase = [0.22, 1, 0.36, 1];

// One step of the timeline. Animations are staggered by index so the bar
// reads as progress. Skipped entirely under reduced motion.
function TimelineStep({ step, index }) {
  const reduce = useReducedMotion();
  const delay = reduce ? 0 : index * 0.3;
  const trigger = { once: true, margin: "-10%" };

  return (
    <div className="relative h-full pb-10 pr-8 pt-8">
      <motion.span
        aria-hidden="true"
        className="absolute left-0 top-0 h-px w-full origin-left bg-paper/25"
        initial={reduce ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={trigger}
        transition={{ duration: 0.6, delay, ease: stepEase }}
      />
      <motion.span
        aria-hidden="true"
        className="absolute left-0 top-0 h-2.5 w-2.5 -translate-y-1/2 bg-accent-light"
        initial={reduce ? false : { scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={trigger}
        transition={{ duration: 0.35, delay, ease: stepEase }}
      />
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={trigger}
        transition={{ duration: 0.5, delay: delay + 0.2, ease: stepEase }}
      >
        <div className="tabular text-2xs uppercase tracking-label text-accent-light">
          Step {step.n}
        </div>
        <h4 className="mt-4 font-serif text-2xl text-paper">{step.title}</h4>
        <p className="mt-3 text-base leading-[1.65] text-paper/70">{step.desc}</p>
      </motion.div>
    </div>
  );
}

const stats = [
  { value: "$5M", label: "Savings reported by clients" },
  { value: "30%", label: "Average productivity lift" },
  { value: "4 wks", label: "Average time to launch" },
  { value: "2 days", label: "Typical training required" },
];

const field =
  "w-full border-0 border-b border-rule bg-transparent px-0 py-3 text-base text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none";
const fieldLabel = "text-2xs uppercase tracking-label text-ink-muted";

export default function EAACapitalLanding() {
  return (
    <PageLayout>
      {/* Hero ------------------------------------------------------------ */}
      <Section
        id="home"
        tone="ink"
        space="tight"
        className="relative overflow-hidden pt-14 md:pt-20"
      >
        {/* Soft accent glow, upper right — depth without a literal graphic. */}
        <div aria-hidden="true" className="hero-glow pointer-events-none absolute inset-0" />

        <Container>
          <div className="relative z-10 grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
            {/* One column, one starting edge: eyebrow, headline, paragraph,
                buttons all stack on the same left rule. */}
            <Reveal className="lg:col-span-7">
              <Eyebrow index="01" inverted>
                AI & process consulting for emerging businesses
              </Eyebrow>

              <Display as="h1" size="xl" className="mt-6 max-w-xl">
                <span className="block">Reimagine how you work,</span>
                <span className="block italic">and grow your business.</span>
              </Display>

              <p className="mt-6 max-w-xl text-lg leading-[1.65] text-paper/70">
                Today's technology can answer your calls, chase your follow-ups and clear your paperwork. At EAA Cap, we get to know your team, handle the details and build around your goals.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Button to="#contact" variant="primary" arrow>
                  Start a Conversation
                </Button>
                <Button to="#results" variant="inverted">
                  See How We Help
                </Button>
              </div>
            </Reveal>

            {/* Enclosed as one bordered panel so it reads as a single object
                beside the copy, rather than as a second column of text
                competing for the reader's starting point. Paper-tinted
                outline instead of a solid card — a solid paper-raised panel
                here would read as a light box dropped onto the dark hero. */}
            <Reveal delay={0.08} className="lg:col-span-5">
              <div className="rounded-lg border border-paper/15 bg-paper/5 p-7 sm:p-8">
                <div className="grid gap-8 sm:grid-cols-2">
                  {tracks.map((track) => (
                    <div key={track.label}>
                      <div className="text-2xs font-semibold uppercase tracking-label text-accent-light">
                        {track.label}
                      </div>
                      <ul className="mt-4">
                        {track.items.map((item) => (
                          <li
                            key={item}
                            className="border-t border-paper/15 py-2.5 text-sm text-paper/90"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Stats ----------------------------------------------------------- */}
      <Section space="flush" className="mt-6 md:mt-12">
        <Container>
          {/* gap-px over a rule-colored background draws exact hairlines
              between cells at any column count. overflow-hidden clips the
              cells to the strip's own rounded corners. */}
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border-y border-rule bg-rule md:grid-cols-4">
            {stats.map((s) => (
              <Stat key={s.label} value={s.value} label={s.label} className="bg-paper px-6 py-9" />
            ))}
          </div>
        </Container>
      </Section>

      {/* Services -------------------------------------------------------- */}
      <Section id="services">
        <Container>
          <Reveal>
            <SectionHeader
              index="02"
              eyebrow="What we do"
              title="Every solution starts with your workflow"
              intro="We improve processes, manage change and build the technology that growing businesses need: AI agents, websites, and contact center software that help you grow and cut costs."
            />
          </Reveal>

          {/* Four across on desktop (one row, minimal scrolling), 2x2 on tablet. */}
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.05}>
                <article className="flex h-full flex-col overflow-hidden rounded-lg border border-rule bg-paper-raised">
                  <div className="aspect-[16/10] w-full border-b border-rule">
                    <ServiceArt kind={s.art} />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="tabular text-2xs uppercase tracking-label text-accent">
                      {s.n}
                    </div>
                    <h3 className="mt-2.5 font-serif text-xl leading-snug text-ink">
                      {s.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-[1.6] text-ink-muted">{s.desc}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* Approach -------------------------------------------------------- */}
      <Section tone="ink" className="relative overflow-hidden">
        <div aria-hidden="true" className="hero-glow pointer-events-none absolute inset-0" />
        <Container className="relative z-10">
          <Reveal>
            <SectionHeader
              inverted
              index="03"
              eyebrow="How we work"
              title="We start with the result you want"
              intro="We learn how your business really runs, then work backward from the outcome you're after."
            />
          </Reveal>

          {/* Timeline: one hairline runs across the row with a square node for
              each step. On scroll, each segment draws left to right and its
              node pops in as the line reaches it, step by step. */}
          <ol className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <li key={step.title}>
                <TimelineStep step={step} index={i} />
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      {/* Results --------------------------------------------------------- */}
      <Section id="results" bordered>
        <Container>
          <Reveal>
            <SectionHeader index="04" eyebrow="Results" title="Results that matter" />
          </Reveal>

          {/* Outcomes run as one even row, then the testimonial closes the
              section as a single full-width card. Both share the container's
              edges, so neither leaves a hole beside the other. */}
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {outcomes.map((o, i) => (
              <li key={o.lead}>
                <Reveal delay={i * 0.05} className="h-full">
                  {/* On hover the accent color rises from the bottom edge. */}
                  <div className="outcome-card relative flex h-full flex-col overflow-hidden rounded-lg border border-rule bg-paper-raised p-7">
                    <span aria-hidden="true" className="outcome-fill absolute inset-0 bg-accent" />
                    <p className="relative flex flex-col">
                      {/* Two lines reserved, so the rules align across cards. */}
                      <span className="outcome-lead font-serif text-3xl leading-[1.15] text-ink md:min-h-[2.3em]">
                        {o.lead}
                      </span>{" "}
                      <span className="outcome-rest mt-6 border-t border-rule pt-6 text-base leading-[1.6] text-ink-muted">
                        {o.rest}
                      </span>
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>

          <Reveal>
            <figure className="mt-5 grid overflow-hidden rounded-lg border border-rule bg-paper-raised md:grid-cols-12">
              {/* The panel matches the logo file's own cream ground. */}
              <div className="flex items-center justify-center border-b border-rule bg-[#FCF3E0] p-6 md:col-span-4 md:border-b-0 md:border-r">
                <img
                  src="/logos/blossom.webp"
                  alt="Blossoming Mind Therapies logo"
                  width="1200"
                  height="956"
                  loading="lazy"
                  className="h-auto w-full max-w-[13rem] md:max-w-[18rem]"
                />
              </div>
              <div className="flex flex-col justify-center p-7 sm:p-10 md:col-span-8 lg:p-12">
                <blockquote className="font-serif text-2xl italic leading-[1.4] text-ink lg:text-[1.75rem]">
                  “EAA Cap helped us grow our ABA practice from 20 to 150 annual patients. While I
                  focus on hiring and training therapists, developing new programs, and building
                  relationships, EAA Cap provides the tools we need to attract new patients and
                  automate time-consuming tasks—giving me and my team more time to do what we love
                  most.”
                </blockquote>
                <figcaption className="mt-6 text-2xs uppercase tracking-label text-ink-muted">
                  Alex, CEO of Blossoming Mind Therapies
                </figcaption>
                <div className="mt-6">
                  <Button to="/portfolio/blossoming-mind-therapies" variant="link" arrow>
                    Read the case study
                  </Button>
                </div>
              </div>
            </figure>
          </Reveal>
        </Container>
      </Section>

      {/* Contact --------------------------------------------------------- */}
      <Section id="contact" bordered>
        <Container>
          <Reveal>
            <SectionHeader
              index="05"
              eyebrow="Contact"
              title="Let’s talk about your roadmap"
              intro="Tell us about your goals and we’ll reply within one business day."
            />
          </Reveal>

          <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-7">
              <form action="https://formspree.io/f/xqadveqj" method="POST">
                <div className="grid gap-7 sm:grid-cols-2">
                  <div>
                    <label className={fieldLabel} htmlFor="FullName">
                      Full Name
                    </label>
                    <input
                      id="FullName"
                      type="text"
                      name="FullName"
                      placeholder="Enter your name"
                      className={field}
                    />
                  </div>
                  <div>
                    <label className={fieldLabel} htmlFor="email">
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      name="email"
                      placeholder="sample@company.com"
                      className={field}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className={fieldLabel} htmlFor="company">
                      Company
                    </label>
                    <input
                      id="company"
                      type="text"
                      name="company"
                      placeholder="Your company"
                      className={field}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className={fieldLabel} htmlFor="message">
                      What do you need help with?
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      name="message"
                      placeholder="Tell us what you’re working on"
                      className={`${field} resize-none`}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-9 inline-flex items-center gap-2.5 rounded-lg bg-accent px-6 py-3.5 text-ui uppercase tracking-label text-white transition-colors hover:bg-accent-deep"
                >
                  Send Inquiry
                </button>
              </form>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-4 lg:col-start-9">
              <div className="rounded-lg border border-rule bg-paper-raised p-7">
                <dl>
                  <div className="pb-6">
                    <dt className="text-2xs uppercase tracking-label text-accent">Quick chat</dt>
                    <dd className="mt-3 text-base leading-[1.65] text-ink-muted">
                      Prefer to talk? Book a short intro call and we’ll tell you quickly if we’re a fit.
                      <div className="mt-4">
                        <Button
                          to="https://cal.com/edgaralza/15-minute-discovery-chat"
                          variant="link"
                          arrow
                        >
                          Schedule time
                        </Button>
                      </div>
                    </dd>
                  </div>

                  <div className="border-t border-rule py-6">
                    <dt className="text-2xs uppercase tracking-label text-accent">Phone</dt>
                    <dd className="mt-3 space-y-1.5 text-base text-ink-muted">
                      <div>+1 (754) 291 - 5170</div>
                    </dd>
                  </div>

                  <div className="border-t border-rule pt-6">
                    <dt className="text-2xs uppercase tracking-label text-accent">Offices</dt>
                    <dd className="mt-3 text-base text-ink-muted">Fort Lauderdale, FL</dd>
                  </div>
                </dl>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>
    </PageLayout>
  );
}
