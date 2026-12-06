import Link from "next/link";
import { ArrowUpRight, Minus } from "lucide-react";
import { getModule, publicCapabilities, type ProductModule } from "@/config/features";
import { getIndustry } from "@/config/industries";
import { screenComponents } from "@/components/product-demo/screens";
import { IllustrativeNote } from "@/components/product-demo/primitives";
import { LinkButton } from "@/components/ui/button";
import { Eyebrow, SectionIntro } from "@/components/ui/section";
import { TrackView } from "@/components/ui/track-view";
import { FinalCta } from "./home-sections";
import { WorkflowSteps } from "./workflow-steps";

/** Outcome-focused hero headlines for the main modules; others use the register's headline. */
const heroHeadline: Partial<Record<string, string>> = {
  workforce: "Know who’s working, where and on what.",
  "project-operations": "Keep the moving parts of every project connected.",
  "field-operations": "Bring the reality of the site into the office.",
  "time-attendance": "Accurate records. Clearer workforce decisions.",
  payroll: "Turn verified hours into payroll-ready information.",
  compliance: "Make workforce readiness part of everyday operations.",
  reporting: "See what matters before it becomes a problem.",
};

export function FeaturePage({ m }: { m: ProductModule }) {
  const Screen = screenComponents[m.screen];
  const caps = publicCapabilities(m);
  return (
    <>
      <TrackView event="feature_page_viewed" page={m.slug} />

      {/* Hero */}
      <section aria-labelledby="feature-title" className="pb-16 pt-10 sm:pt-14 lg:pb-24 lg:pt-16">
        <div className="container-x">
          <nav aria-label="Breadcrumb" className="text-[13.5px] text-n-500">
            <Link href="/platform" className="hover:text-ink-950">Platform</Link>
            <span aria-hidden="true" className="mx-2 text-n-300">/</span>
            <span className="text-n-800">{m.name}</span>
          </nav>
          <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-7">
              <Eyebrow>{m.name}</Eyebrow>
              <h1 id="feature-title" className="t-h1 mt-6 text-ink-950">{heroHeadline[m.slug] ?? m.headline}</h1>
            </div>
            <div className="lg:col-span-5 lg:pb-1">
              {heroHeadline[m.slug] && <p className="text-[17px] font-semibold leading-snug text-ink-950">{m.headline}</p>}
              <p className={heroHeadline[m.slug] ? "t-lead mt-3 text-n-600" : "t-lead text-n-600"}>{m.intro}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <LinkButton href={`/demo?interest=${m.slug}`} size="lg">Request a Demo</LinkButton>
                <LinkButton href="/platform#journey" size="lg" variant="secondary">See the walkthrough</LinkButton>
              </div>
            </div>
          </div>
          <div className="mt-14 lg:mt-16" data-reveal>
            <div className="rounded-[8px] border border-n-150 bg-white p-3 sm:p-6 lg:p-8">
              <Screen />
            </div>
            <IllustrativeNote className="mt-3" />
          </div>
        </div>
      </section>

      {/* Problem */}
      <section aria-labelledby="problem-title" className="section-y border-t border-n-150 bg-white">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionIntro id="problem-title" eyebrow="The challenge" title={m.problem.heading} />
            <p className="t-body measure mt-6 text-n-600" data-reveal>{m.problem.body}</p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 lg:self-end" data-reveal>
            <ul className="border-t border-n-200">
              {m.problem.points.map((p) => (
                <li key={p} className="flex items-start gap-3 border-b border-n-150 py-4 text-[15.5px] text-n-700">
                  <Minus className="mt-1 size-4 shrink-0 text-n-400" aria-hidden="true" />
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-8 border-l-2 border-brand-500 pl-5">
              <p className="t-eyebrow text-brand-800">With Axtara</p>
              <p className="mt-2 text-[18px] font-medium leading-snug text-ink-950">{m.outcome}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities — omitted entirely when none may be shown in this release stage */}
      {caps.length > 0 && (
      <section id="capabilities" aria-labelledby="cap-title" className="section-y scroll-mt-20 border-t border-n-150">
        <div className="container-x">
          <SectionIntro id="cap-title" eyebrow="Capabilities" title={`What ${m.shortName === "Payroll Prep" ? "payroll preparation" : m.name.toLowerCase()} covers`} lead="Connected to the rest of Axtara. Your demo is tailored to the capabilities included in your plan." />
          <ul className="mt-12 grid border-t border-n-200 md:grid-cols-2 md:gap-x-16">
            {caps.map((c) => (
              <li key={c.id} className="border-b border-n-150 py-6" data-reveal>
                <h3 className="text-[17px] font-semibold tracking-[-0.01em] text-ink-950">{c.name}</h3>
                <p className="mt-1.5 max-w-lg text-[15px] leading-6 text-n-600">{c.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      )}

      {/* Workflow */}
      <section aria-labelledby="wf-title" className="section-y border-t border-n-150 bg-white">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <SectionIntro id="wf-title" eyebrow="How it works" title={m.workflow.title} />
            <p className="text-[13px] text-n-500">Demonstration data</p>
          </div>
          <div className="mt-12">
            <WorkflowSteps steps={m.workflow.steps} />
          </div>
        </div>
      </section>

      {/* Related + industries */}
      <section aria-labelledby="rel-title" className="section-y border-t border-n-150">
        <div className="container-x grid gap-14 lg:grid-cols-2">
          <div>
            <Eyebrow>Connected modules</Eyebrow>
            <h2 id="rel-title" className="t-h3 mt-5 text-ink-950">Works with the rest of Axtara</h2>
            <ul className="mt-8 border-t border-n-200">
              {m.related.map((slug) => {
                const r = getModule(slug)!;
                return (
                  <li key={slug}>
                    <Link href={`/platform/${slug}`} className="group flex items-center gap-4 border-b border-n-150 py-4">
                      <span className="min-w-0 flex-1">
                        <span className="block text-[16px] font-semibold text-ink-950 group-hover:text-brand-800">{r.name}</span>
                        <span className="block text-[14px] text-n-500">{r.navDescription}</span>
                      </span>
                      <ArrowUpRight className="size-4 text-n-400 group-hover:text-brand-800" aria-hidden="true" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
          <div>
            <Eyebrow>In your industry</Eyebrow>
            <h2 className="t-h3 mt-5 text-ink-950">Where it matters most</h2>
            <ul className="mt-8 space-y-6">
              {m.industryNotes.map((n) => {
                const ind = getIndustry(n.industry)!;
                return (
                  <li key={n.industry} className="border-l-2 border-brand-200 pl-5">
                    <Link href={`/industries/${ind.slug}`} className="text-[16px] font-semibold text-ink-950 hover:text-brand-800">{ind.name}</Link>
                    <p className="mt-1 text-[15px] leading-6 text-n-600">{n.note}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      <FinalCta title={`See ${m.shortName === "Payroll Prep" ? "payroll preparation" : m.name.toLowerCase()} in a live demo.`} lead="We'll walk through it with examples from your own projects, crews and approval process." />
    </>
  );
}
