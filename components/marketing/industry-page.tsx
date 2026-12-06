import Link from "next/link";
import { ArrowRight, Lock, Monitor, Smartphone } from "lucide-react";
import { getModule } from "@/config/features";
import { publicJobs, type Industry } from "@/config/industries";
import { appById, publicApps } from "@/content/collaboration";
import { screenComponents } from "@/components/product-demo/screens";
import { IllustrativeNote } from "@/components/product-demo/primitives";
import { LinkButton } from "@/components/ui/button";
import { Eyebrow, SectionIntro } from "@/components/ui/section";
import { EditorialImage } from "@/components/ui/editorial-image";
import { TrackView } from "@/components/ui/track-view";
import { FinalCta } from "./home-sections";

export function IndustryPage({ ind }: { ind: Industry }) {
  const Primary = screenComponents[ind.primaryScreen];
  const Secondary = screenComponents[ind.secondaryScreen];
  const jobs = publicJobs(ind);
  const teamApps = ind.apps.map(appById).filter((a): a is NonNullable<typeof a> => !!a && publicApps.includes(a));
  return (
    <>
      <TrackView event="industry_page_viewed" page={ind.slug} />

      {/* Hero: editorial headline, then a large photograph */}
      <section aria-labelledby="ind-title" className="pb-16 pt-10 sm:pt-14 lg:pb-24 lg:pt-20">
        <div className="container-x">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-7">
              <Eyebrow>{ind.eyebrow}</Eyebrow>
              <h1 id="ind-title" className="t-h1 mt-6 text-ink-950">{ind.headline}</h1>
            </div>
            <div className="lg:col-span-5 lg:pb-1">
              <p className="t-lead text-n-600">{ind.intro}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <LinkButton href={`/demo?interest=platform&business=${ind.slug}`} size="lg">Request a Demo</LinkButton>
                <LinkButton href="/platform" size="lg" variant="secondary">Explore the Platform</LinkButton>
              </div>
            </div>
          </div>
          <EditorialImage slot={ind.photoKey} priority className="mt-12 aspect-[4/3] rounded-[6px] sm:aspect-[16/9] lg:mt-16 lg:aspect-[21/9]" sizes="(min-width: 1440px) 1280px, 100vw" />
        </div>
      </section>

      {/* Realities */}
      <section aria-labelledby="real-title" className="section-y border-t border-n-150 bg-white">
        <div className="container-x">
          <SectionIntro id="real-title" eyebrow="What you deal with" title="We know how your work actually runs." />
          <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-10">
            {ind.realities.map((r, i) => (
              <li key={r.title} className="border-t border-n-200 pt-6" data-reveal>
                <span className="font-mono text-[13px] text-n-400">0{i + 1}</span>
                <h3 className="mt-3 text-[19px] font-semibold tracking-[-0.012em] text-ink-950">{r.title}</h3>
                <p className="mt-2 text-[15.5px] leading-7 text-n-600">{r.body}</p>
              </li>
            ))}
          </ol>
          <div className="mt-16" data-reveal>
            <div className="rounded-[8px] border border-n-150 bg-n-25 p-3 sm:p-6 lg:p-8">
              <Primary />
            </div>
            <IllustrativeNote className="mt-3" />
          </div>
        </div>
      </section>

      {/* Answers */}
      <section aria-labelledby="ans-title" className="section-y border-t border-n-150">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionIntro id="ans-title" eyebrow="How Axtara helps" title={`Built around ${ind.shortName.toLowerCase() === "developers" ? "development" : ind.shortName.toLowerCase()} operations.`} />
            <ul className="mt-10 border-t border-n-200">
              {ind.answers.map((a) => {
                const m = getModule(a.module)!;
                return (
                  <li key={a.title}>
                    <Link href={`/platform/${m.slug}`} className="group block border-b border-n-150 py-5">
                      <span className="t-eyebrow block text-brand-800">{m.name}</span>
                      <span className="mt-2 block text-[17px] font-semibold text-ink-950 group-hover:text-brand-800">{a.title}</span>
                      <span className="mt-1 block text-[15px] leading-6 text-n-600">{a.body}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="lg:col-span-7 lg:pt-28" data-reveal>
            <div className="rounded-[8px] border border-n-150 bg-white p-3 sm:p-6 lg:sticky lg:top-28">
              <Secondary />
            </div>
            <IllustrativeNote className="mt-3" />
          </div>
        </div>
      </section>

      {/* What you do in Axtara */}
      {jobs.length > 0 && (
        <section aria-labelledby="jobs-title" className="section-y border-t border-n-150 bg-white">
          <div className="container-x grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionIntro id="jobs-title" eyebrow="In Axtara" title="What you do in Axtara." />
              <p className="mt-5 flex gap-2 text-[15px] leading-7 text-n-600" data-reveal>
                <Lock className="mt-1.5 size-4 shrink-0 text-brand-800" aria-hidden="true" />
                {ind.dataPosition}
              </p>
            </div>
            <ol className="lg:col-span-7 lg:col-start-6">
              {jobs.map((j, i) => (
                <li key={j.title} className="grid grid-cols-[44px_1fr] gap-4 border-t border-n-150 py-5 first:border-t-0 first:pt-0" data-reveal>
                  <span className="font-mono text-[13px] text-n-400">0{i + 1}</span>
                  <div>
                    <h3 className="text-[17px] font-semibold tracking-[-0.01em] text-ink-950">{j.title}</h3>
                    <p className="mt-1 text-[15px] leading-6 text-n-600">{j.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {ind.modes && (
            <div className="container-x mt-16">
              <h3 className="t-eyebrow text-n-500">Two ways developers use Axtara</h3>
              <div className="mt-4 grid gap-px overflow-hidden rounded-[8px] border border-n-150 bg-n-150 md:grid-cols-2">
                {ind.modes.map((m) => (
                  <div key={m.title} className="bg-n-25 p-6 sm:p-7">
                    <p className="text-[17px] font-semibold text-ink-950">{m.title}</p>
                    <p className="mt-2 text-[15px] leading-7 text-n-600">{m.body}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {teamApps.length > 0 && (
            <div className="container-x mt-14">
              <div className="flex flex-col gap-4 border-t border-n-150 pt-8 md:flex-row md:items-center md:justify-between">
                <p className="text-[14px] font-medium text-n-900">Apps your team uses</p>
                <ul className="flex flex-wrap gap-2">
                  {teamApps.map((a) => (
                    <li key={a.id}>
                      <Link href="/collaboration#apps" className="inline-flex items-center gap-2 rounded-[6px] border border-n-150 bg-n-25 px-3 py-2 text-[14px] text-n-800 transition-colors hover:border-n-300">
                        {a.device === "Web" ? <Monitor className="size-4 text-brand-800" aria-hidden="true" /> : <Smartphone className="size-4 text-brand-800" aria-hidden="true" />}
                        {a.name}
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link href="/collaboration" className="inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-brand-800 hover:underline">How the apps connect <ArrowRight className="size-4" aria-hidden="true" /></Link>
              </div>
            </div>
          )}
        </section>
      )}

      {/* Scenario */}
      <section aria-labelledby="sc-title" className="section-y border-t border-n-150">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow>Illustrative scenario</Eyebrow>
            <h2 id="sc-title" className="t-h2 mt-5 text-ink-950">{ind.scenario.title}</h2>
            <p className="mt-6 text-[16px] leading-7 text-n-600">{ind.scenario.context}</p>
            <p className="mt-6 text-[13px] text-n-500">A fictional example using demonstration data, not a customer project.</p>
          </div>
          <ol className="border-t border-n-200 lg:col-span-7 lg:col-start-6">
            {ind.scenario.beats.map((b, i) => (
              <li key={i} className="grid grid-cols-[80px_1fr] gap-4 border-b border-n-150 py-6 sm:grid-cols-[110px_1fr] sm:gap-8">
                <span className="font-mono text-[14px] font-medium text-brand-800">{b.time}</span>
                <div>
                  <p className="text-[13px] font-medium text-n-500">{b.who}</p>
                  <p className="mt-1 text-[16.5px] leading-7 text-ink-950">{b.what}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Modules used */}
      <section aria-labelledby="mod-title" className="section-y-sm border-t border-n-150 bg-white">
        <div className="container-x">
          <h2 id="mod-title" className="t-h3 text-ink-950">The modules {ind.shortName.toLowerCase()} use most</h2>
          <ul className="mt-10 grid border-t border-n-200 sm:grid-cols-2 lg:grid-cols-4">
            {ind.modules.map((slug) => {
              const m = getModule(slug)!;
              return (
                <li key={slug}>
                  <Link href={`/platform/${slug}`} className="group flex h-full flex-col border-b border-n-150 py-6 sm:pr-6">
                    <span className="text-[16px] font-semibold text-ink-950 group-hover:text-brand-800">{m.name}</span>
                    <span className="mt-1 text-[14px] text-n-500">{m.navDescription}</span>
                    <span className="mt-auto inline-flex items-center gap-1 pt-4 text-[14px] font-semibold text-brand-800">Learn more <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" /></span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <FinalCta title="See Axtara with your own projects in mind." lead={`We'll tailor the demo to how ${ind.name.toLowerCase()} work — your sites, crews and approvals.`} />
    </>
  );
}
