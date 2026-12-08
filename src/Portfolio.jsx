import React from "react";
import { Link } from "react-router-dom";
import PageLayout from "./components/PageLayout";
import Section from "./components/Section";
import Container from "./components/Container";
import SectionHeader from "./components/SectionHeader";
import Display from "./components/Display";
import Button from "./components/Button";
import Reveal from "./components/Reveal";
import { caseStudies } from "./caseStudies";

const monthYear = (d) =>
  new Date(`${d}-01T00:00:00`).toLocaleDateString("en-US", { month: "short", year: "numeric" });

function Meta({ caseStudy }) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-2xs uppercase tracking-label">
      <span className="text-accent">{caseStudy.category}</span>
      <span aria-hidden="true" className="h-px w-4 bg-rule" />
      <span className="text-ink-muted">{monthYear(caseStudy.date)}</span>
      <span aria-hidden="true" className="h-px w-4 bg-rule" />
      <span className="text-ink-muted">{caseStudy.readTime}</span>
    </div>
  );
}

// Every entry uses the same card: fixed image ratio, clamped title and
// excerpt, and equal heights per row, so the grid reads as one set.
function CaseStudyCard({ caseStudy }) {
  return (
    <Link
      to={`/portfolio/${caseStudy.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-lg border border-rule bg-paper-raised transition-colors hover:border-accent"
    >
      <div className="overflow-hidden">
        <img
          src={caseStudy.image}
          alt={caseStudy.title}
          width={700}
          height={440}
          loading="lazy"
          className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
        />
      </div>

      <div className="flex flex-1 flex-col p-7">
        <Meta caseStudy={caseStudy} />
        <h2 className="mt-4 line-clamp-2 min-h-[2.75em] font-serif text-2xl leading-snug text-ink transition-colors group-hover:text-accent">
          {caseStudy.title}
        </h2>
        <p className="mt-3 line-clamp-3 flex-1 text-base leading-[1.65] text-ink-muted">
          {caseStudy.excerpt}
        </p>
        <div className="mt-6 text-2xs uppercase tracking-label text-accent">
          See how we did it →
        </div>
      </div>
    </Link>
  );
}

export default function Portfolio() {
  return (
    <PageLayout>
      <Section space="tight" className="pt-14 md:pt-20">
        <Container>
          <Reveal>
            <SectionHeader
              as="h1"
              size="xl"
              index="01"
              eyebrow="Client Results"
              title="Case Studies & Success Stories"
              intro="We partner with growing businesses to automate operations, deploy AI, and unlock scale — without proportional overhead."
            />
          </Reveal>
        </Container>
      </Section>

      <Section space="tight">
        <Container>
          <div className="grid gap-6 md:grid-cols-2">
            {caseStudies.map((cs, i) => (
              <Reveal key={cs.id} delay={i * 0.06} className="h-full">
                <CaseStudyCard caseStudy={cs} />
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section bordered>
        <Container>
          <Reveal>
            <div className="max-w-2xl">
              <Display as="h2" size="lg">
                Ready to write your success story?
              </Display>
              <p className="mt-5 text-lg leading-[1.65] text-ink-muted">
                Let's discuss how we can help you achieve similar results.
              </p>
              <div className="mt-8">
                <Button to="/#contact" variant="primary" arrow>
                  Book a Consult
                </Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>
    </PageLayout>
  );
}
