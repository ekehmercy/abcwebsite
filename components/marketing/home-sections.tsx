import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Clock, Lock, MapPin } from "lucide-react";
import { modules, publicCapabilities, publicCapability, type ModuleSlug } from "@/config/features";
import { industries } from "@/config/industries";
import { plans } from "@/config/pricing";
import { appUrls } from "@/config/site";
import { integrationCategories, availableIntegrations } from "@/config/integrations";
import { publicApps } from "@/content/collaboration";
import { publicSecurityPrinciples } from "@/content/security";
import { visibleArticles, categoryName } from "@/content/resources";
import { Eyebrow, SectionIntro } from "@/components/ui/section";
import { LinkButton, TextLink } from "@/components/ui/button";
import { Tabs } from "@/components/ui/tabs";
import { EditorialImage } from "@/components/ui/editorial-image";
import { screenComponents } from "@/components/product-demo/screens";
import { ApprovalsPhone, AttendanceDemo, ClockInPhone, PayrollDemo, ProjectsDemo, ReportingDemo } from "@/components/product-demo/interactive";
import {
  MobileApprovals, MobileClockIn, MobileDailyReport, MobileHome, MobileSchedule,
} from "@/components/product-demo/mobile-screens";
import { Avatar, IllustrativeNote, Panel, PhoneFrame, Tag } from "@/components/product-demo/primitives";
import { HeroDemo } from "./hero-demo";
import { Journey, type JourneyStep } from "./journey";
import { PlanPrice } from "./plan-price";
import type { RateCard } from "@/lib/pricing-engine";
import { cn } from "@/lib/cn";

const cap = (moduleSlug: ModuleSlug, id: string) => publicCapability(moduleSlug, id);

/* ═════════════ 1. Hero ═════════════ */
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="pb-16 pt-10 sm:pt-14 lg:pb-24 lg:pt-20">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <Eyebrow className="text-brand-800">Construction &amp; workforce operations software</Eyebrow>
            <h1 id="hero-title" className="t-display mt-6 text-ink-950">
              Every crew. Every project. <span className="text-brand-800">One connected operation.</span>
            </h1>
          </div>
          <div className="lg:col-span-5 lg:pb-2">
            <p className="t-lead text-n-700">
              Connect your workforce, site activities and project teams in one place. From daily field updates to management decisions, Axtara helps construction businesses stay informed, organised and in control.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <LinkButton href="/demo" size="lg">Request a Demo</LinkButton>
              <LinkButton href="/platform" size="lg" variant="secondary">Explore the Platform</LinkButton>
            </div>
          </div>
        </div>
        <EditorialImage
          slot="hero"
          priority
          sizes="(min-width: 1440px) 1280px, 100vw"
          className="mt-12 aspect-[4/3] rounded-[6px] sm:aspect-[16/9] lg:mt-16 lg:aspect-[21/9]"
        />
      </div>
    </section>
  );
}

/* ═════════════ 2. The operational challenge ═════════════ */
export function Problem() {
  const sources = [
    { k: "Attendance", v: "Paper sign-in sheets that someone retypes before payroll." },
    { k: "Crews", v: "Spreadsheets that are out of date by the time they are shared." },
    { k: "Site updates", v: "Group chats where photos and decisions are hard to find later." },
    { k: "Costs and approvals", v: "Separate systems, reconciled by hand at the end of the month." },
  ];
  return (
    <section aria-labelledby="problem-title" className="section-y border-t border-n-150">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5" data-reveal>
          <Eyebrow>The operational challenge</Eyebrow>
          <h2 id="problem-title" className="t-h2 mt-5 text-ink-950">Construction is complex. Managing it shouldn’t be.</h2>
        </div>
        <div className="lg:col-span-6 lg:col-start-7" data-reveal>
          <p className="t-lead text-n-700">
            Most construction businesses run on a patchwork of paper, spreadsheets, messages and separate systems. Every handoff between them is a chance for hours, costs or decisions to go missing.
          </p>
          <dl className="mt-10 border-t border-n-200">
            {sources.map((s) => (
              <div key={s.k} className="grid gap-1 border-b border-n-150 py-4 sm:grid-cols-[180px_1fr] sm:gap-6">
                <dt className="text-[15px] font-semibold text-ink-950">{s.k}</dt>
                <dd className="text-[15px] leading-6 text-n-600">{s.v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-[15px] leading-7 text-n-700">Axtara replaces those handoffs with one connected record, from the site gate to the payroll schedule.</p>
        </div>
      </div>
    </section>
  );
}

/* ═════════════ 3. Who Axtara serves ═════════════ */
const audienceCopy: Record<string, string> = {
  "general-contractors": "Coordinate subcontractors, work packages, site activities and project information with greater clarity.",
  "real-estate": "Stay informed with reviewed progress, published project updates and the decisions that need your attention.",
  subcontractors: "Manage your workforce, jobs, attendance and project commitments while keeping your business operations under control.",
};

export function Audiences() {
  const order = ["general-contractors", "real-estate", "subcontractors"] as const;
  const shown = order.map((slug) => industries.find((i) => i.slug === slug)!);
  const infra = industries.find((i) => i.slug === "infrastructure");
  return (
    <section aria-labelledby="audiences-title" className="section-y border-t border-n-150 bg-white">
      <div className="container-x">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7" data-reveal>
            <Eyebrow>Who it’s for</Eyebrow>
            <h2 id="audiences-title" className="t-h2 mt-5 text-ink-950">Built around the people who build.</h2>
          </div>
          <p className="t-lead text-n-600 lg:col-span-5" data-reveal>
            Each business on a project carries different responsibilities. Axtara gives each one the tools for its own work, connected where the work is shared.
          </p>
        </div>
        <ul className="mt-14 grid gap-10 md:grid-cols-3 md:gap-6 lg:gap-8">
          {shown.map((ind) => (
            <li key={ind.slug} data-reveal>
              <Link href={`/industries/${ind.slug}`} className="group block">
                <EditorialImage slot={ind.photoKey} className="aspect-[4/5] rounded-[6px] sm:aspect-[4/3] md:aspect-[4/5]" sizes="(min-width: 768px) 33vw, 100vw" />
                <h3 className="t-h4 mt-6 text-ink-950">{ind.name}</h3>
                <p className="mt-3 text-[16px] leading-7 text-n-600">{audienceCopy[ind.slug] ?? ind.segmentBlurb}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-[15px] font-semibold text-brand-800 group-hover:underline group-hover:underline-offset-4">
                  Learn more <span className="sr-only">about Axtara for {ind.name}</span>
                  <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
        {infra && (
          <p className="mt-12 border-t border-n-150 pt-6 text-[15px] text-n-600">
            Also working on roads, drainage and civil projects?{" "}
            <Link href={`/industries/${infra.slug}`} className="font-semibold text-brand-800 underline-offset-4 hover:underline">Axtara for {infra.name.toLowerCase()}</Link>
          </p>
        )}
      </div>
    </section>
  );
}

/* ═════════════ 4. One connected platform ═════════════ */
export function ConnectedPlatform() {
  return (
    <section aria-labelledby="platform-title" className="section-y border-t border-n-150">
      <div className="container-x">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7" data-reveal>
            <Eyebrow>One connected platform</Eyebrow>
            <h2 id="platform-title" className="t-h2 mt-5 text-ink-950">Four applications. One record of the work.</h2>
          </div>
          <p className="t-lead text-n-600 lg:col-span-5" data-reveal>
            Office teams, trade contractors, supervisors and field workers each use the application made for their job. Authorised information moves between them, so a clock-in at the gate is the same record the project manager and payroll team rely on.
          </p>
        </div>
        <div className="mt-14" data-reveal>
          <HeroDemo />
        </div>
        <ul className="mt-14 grid border-t border-n-200 sm:grid-cols-2 lg:grid-cols-4" aria-label="The four Axtara applications">
          {publicApps.map((a, i) => (
            <li key={a.id} className={cn("border-b border-n-150 py-6 sm:pr-6 lg:border-b-0", i > 0 && "lg:border-l lg:pl-6")}>
              <p className="text-[12.5px] font-medium text-n-500">{a.device === "Web" ? "Web application" : "Mobile application"}</p>
              <h3 className="mt-1.5 text-[17px] font-semibold tracking-[-0.01em] text-ink-950">{a.name}</h3>
              <p className="mt-1 text-[14px] text-n-500">{a.who}</p>
              <p className="mt-3 text-[15px] leading-6 text-n-700">{a.summary}</p>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
          <TextLink href="/platform">Platform overview</TextLink>
          <TextLink href="/mobile">The mobile apps</TextLink>
        </div>
      </div>
    </section>
  );
}

/* ═════════════ 5. Capability showcase ═════════════ */
const showcase: { slug: ModuleSlug; label: string }[] = [
  { slug: "project-operations", label: "Project Operations" },
  { slug: "workforce", label: "Workforce Management" },
  { slug: "field-operations", label: "Field Operations" },
  { slug: "time-attendance", label: "Time and Attendance" },
  { slug: "bids-rfis", label: "Bids and RFIs" },
  { slug: "compliance", label: "Safety and Compliance" },
  { slug: "payroll", label: "Payroll Preparation" },
  { slug: "reporting", label: "Reporting and Analytics" },
];

export function ProductExplorer() {
  const shown = showcase.map((s) => ({ ...s, m: modules.find((m) => m.slug === s.slug)! })).filter((s) => s.m);
  const panels = shown.map(({ m }) => {
    const Screen = screenComponents[m.screen];
    return (
      <div key={m.slug} className="grid gap-10 lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)] lg:gap-16">
        <div className="lg:pt-2">
          <h3 className="t-h4 text-ink-950">{m.headline}</h3>
          <p className="mt-4 text-[16px] leading-7 text-n-600">{m.intro}</p>
          <ul className="mt-8 border-t border-n-200">
            {publicCapabilities(m).slice(0, 3).map((c) => (
              <li key={c.id} className="border-b border-n-150 py-4">
                <p className="flex items-start gap-2.5 text-[15px] font-semibold text-ink-950"><Check className="mt-0.5 size-4 shrink-0 text-brand-600" aria-hidden="true" />{c.name}</p>
                <p className="mt-1 pl-[26px] text-[14.5px] leading-6 text-n-600">{c.description}</p>
              </li>
            ))}
          </ul>
          <TextLink href={`/platform/${m.slug}`} className="mt-7">Learn more about {m.name}</TextLink>
        </div>
        <div className="min-w-0">
          <div className="rounded-[8px] border border-n-150 bg-n-25 p-3 sm:p-6">
            <Screen />
          </div>
          <IllustrativeNote className="mt-3" />
        </div>
      </div>
    );
  });
  return (
    <section aria-labelledby="explore-title" className="section-y border-t border-n-150 bg-white">
      <div className="container-x">
        <SectionIntro id="explore-title" eyebrow="Capabilities" title="Everything your operation needs to move forward." lead="Choose an area to see what it does. The previews are the product itself, with demonstration data." />
        <Tabs
          label="Product capabilities"
          tabs={shown.map((s) => ({ id: s.slug, label: s.label }))}
          panels={panels}
          layoutClassName="mt-12"
          listClassName="-mx-5 flex snap-x overflow-x-auto border-b border-n-150 px-5 [scrollbar-width:none] sm:mx-0 sm:px-0 xl:flex-wrap"
          trackEvent="product_tour_started"
          tabClass="relative h-12 shrink-0 snap-start whitespace-nowrap px-3 text-[14.5px] font-medium transition-colors after:absolute after:inset-x-3 after:-bottom-px after:h-0.5"
          tabActiveClass="text-ink-950 after:bg-brand-800"
          tabInactiveClass="text-n-500 hover:text-ink-950 after:bg-transparent"
          panelClassName="mt-12 outline-none anim-fade"
        />
      </div>
    </section>
  );
}

/* ═════════════ 6. A construction workday ═════════════ */
export function Workday() {
  const beats = [
    { time: "7:00 AM", title: "The workforce arrives", body: "A field worker checks in against an assigned job. The record carries the site, crew and cost code from the first tap.", c: cap("time-attendance", "ta-clock") },
    { time: "9:30 AM", title: "Work is underway", body: "The supervisor reviews crew activity and captures progress photos and notes as the work happens.", c: cap("field-operations", "fo-daily") },
    { time: "12:45 PM", title: "A site issue is identified", body: "The responsible team records the issue with evidence and routes it to the right person for review.", c: cap("field-operations", "fo-incidents") },
    { time: "4:30 PM", title: "The site report is submitted", body: "An authorised reviewer checks the daily report, then approves it or returns it for corrections.", c: cap("field-operations", "fo-review") },
    { time: "5:30 PM", title: "Management reviews the day", body: "Project and operations teams review progress, outstanding actions and verified hours, built from the same records.", c: cap("reporting", "rp-projects") },
  ].filter((b) => b.c);
  if (beats.length === 0) return null;
  return (
    <section aria-labelledby="workday-title" className="section-y border-t border-n-150">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28" data-reveal>
            <Eyebrow>A day on site</Eyebrow>
            <h2 id="workday-title" className="t-h2 mt-5 text-ink-950">From the first site check‑in to the last management decision.</h2>
            <p className="mt-6 text-[16px] leading-7 text-n-600">An illustrative day on a fictional commercial project, showing how information moves from the site to the office.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <LinkButton href="/tour" variant="secondary" arrow>Take the product tour</LinkButton>
            </div>
          </div>
        </div>
        <ol className="border-t border-n-200 lg:col-span-7 lg:col-start-6">
          {beats.map((b) => (
            <li key={b.time} className="grid gap-2 border-b border-n-150 py-7 sm:grid-cols-[120px_1fr] sm:gap-8" data-reveal>
              <p className="font-mono text-[14px] font-medium text-brand-800">{b.time}</p>
              <div>
                <h3 className="text-[19px] font-semibold tracking-[-0.012em] text-ink-950">{b.title}</h3>
                <p className="mt-2 text-[16px] leading-7 text-n-600">{b.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ═════════════ 5. Operational journey ═════════════ */
function TimeEntryCard() {
  return (
    <div className="mx-auto grid max-w-[760px] items-center gap-6 md:grid-cols-[auto_1fr]">
      <PhoneFrame label="Kemar Williams is clocked in at Harbour Point" className="mx-auto w-[232px]"><MobileClockIn stage={2} title="Axtara Field" /></PhoneFrame>
      <Panel title="Time entry · TE-20418" meta="Created 06:52">
        <dl className="ui-md grid grid-cols-[auto_1fr] gap-x-5 gap-y-2.5">
          <dt className="text-n-500">Worker</dt><dd className="flex items-center gap-2 text-n-900"><Avatar name="Kemar Williams" size={20} />Kemar Williams</dd>
          <dt className="text-n-500">Project</dt><dd className="text-n-900">Harbour Point Commercial Development</dd>
          <dt className="text-n-500">Site · area</dt><dd className="text-n-900">Block B · Level 3 slab</dd>
          <dt className="text-n-500">Cost code</dt><dd className="font-mono text-n-900">03-200 · Structural works</dd>
          <dt className="text-n-500">Location</dt><dd className="flex items-center gap-1.5 text-ok"><MapPin className="size-3.5" aria-hidden="true" />Inside site boundary</dd>
          <dt className="text-n-500">Status</dt><dd><Tag tone="warn"><Clock className="size-3" aria-hidden="true" />Sent to Shanice Brown for review</Tag></dd>
        </dl>
      </Panel>
    </div>
  );
}

export function OperationalJourney() {
  const steps: JourneyStep[] = [
    { title: "Clock in on site", actor: "Field worker", person: "Kemar Williams, Steel Fixer", detail: "Kemar arrives at the Harbour Point gate. His site, crew and shift are already in Axtara Field — one tap records the start of his day." },
    { title: "Linked to site and project", actor: "Site verification", person: "Recorded automatically", detail: "The clock-in is checked against the Block B site boundary and attached to Harbour Point, Block B and cost code 03-200. Nobody re-keys it later." },
    { title: "Review and approve", actor: "Site supervisor", person: "Shanice Brown, Site Supervisor", detail: "Shanice sees her crew's clock-ins and any exceptions on her phone, resolves them on the spot and approves the hours." },
    { title: "Update the project picture", actor: "Project manager", person: "Andre Campbell, Project Manager", detail: "Approved hours flow into labour cost by cost code. Andre sees Structural works at 94% of its labour budget and acts while there is still time." },
    { title: "Prepare payroll", actor: "Finance", person: "Tavia Reid, Finance Manager", detail: "Only approved hours reach payroll preparation. Tavia clears the variances and prepares the schedule for the payroll provider, which pays employees." },
    { title: "See the whole operation", actor: "Executive", person: "Paul Henry, Operations Director", detail: "Paul reviews progress, labour and exceptions across every project — built from the same records that started on site this morning." },
  ];
  const visuals = [
    <div key="1" className="flex justify-center py-2"><ClockInPhone /></div>,
    <TimeEntryCard key="2" />,
    <div key="3" className="grid items-start gap-6 xl:grid-cols-[auto_1fr]">
      <ApprovalsPhone className="mx-auto" />
      <div className="hidden min-w-0 xl:block"><AttendanceDemo /></div>
    </div>,
    <ProjectsDemo key="4" />,
    <PayrollDemo key="5" />,
    <ReportingDemo key="6" />,
  ];
  return (
    <section id="journey" aria-labelledby="journey-title" className="section-y scroll-mt-16">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionIntro id="journey-title" eyebrow="Product walkthrough" title="From the jobsite to the boardroom." lead="Follow one clock-in through every person who relies on it. Each step is the product itself — tap, approve and explore." />
          <IllustrativeNote className="shrink-0" />
        </div>
        <div className="mt-12">
          <Journey steps={steps} visuals={visuals} />
        </div>
      </div>
    </section>
  );
}

/* ═════════════ 7. Collaboration and privacy ═════════════ */
export function SharedProjects() {
  const shared = ["Package scope, drawings and revisions", "Bid invitations and addenda", "Technical RFIs and change requests", "Daily reports, photos and progress", "Inspection items and handover documents"];
  const sides = [
    { name: "General contractor", eg: "Meridian Construction Group", keeps: ["Owner contract values", "Bid comparisons", "Internal notes", "Its own crews’ payroll"] },
    { name: "Subcontractor", eg: "Volt Line Electrical", keeps: ["Employees’ payroll and bank details", "Labour and plant rates", "Other projects", "Other customers"] },
  ];
  const roles = [
    ["General contractors", "Coordinate shared projects and the packages within them."],
    ["Subcontractors", "Manage their own employees, crews and operations."],
    ["Developers", "Receive the project information they are authorised to see."],
    ["Supervisors", "Submit the site records their work requires."],
    ["Field workers", "See their own assignments, hours and documents."],
  ];
  const Private = ({ side }: { side: (typeof sides)[number] }) => (
    <div className="rounded-[8px] border border-n-150 bg-white p-5">
      <p className="text-[15px] font-semibold text-ink-950">{side.name}</p>
      <p className="text-[13px] text-n-500">e.g. {side.eg} (fictional)</p>
      <p className="mt-5 flex items-center gap-1.5 text-[12.5px] font-semibold text-n-600"><Lock className="size-3.5" aria-hidden="true" />Private to this company</p>
      <ul className="mt-2 space-y-1.5">
        {side.keeps.map((k) => <li key={k} className="text-[14px] text-n-700">{k}</li>)}
      </ul>
    </div>
  );
  return (
    <section aria-labelledby="shared-title" className="section-y border-t border-n-150 bg-white">
      <div className="container-x">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7" data-reveal>
            <Eyebrow>Collaboration and privacy</Eyebrow>
            <h2 id="shared-title" className="t-h2 mt-5 text-ink-950">Work together. Keep your business information protected.</h2>
          </div>
          <p className="t-lead text-n-600 lg:col-span-5" data-reveal>
            Give contractors, subcontractors and project owners the information they need, without exposing private company records. Each company works in its own workspace and shares only what a project requires.
          </p>
        </div>
        <div className="mt-14 grid gap-4 md:grid-cols-[1fr_1.3fr_1fr] md:items-stretch" data-reveal>
          <Private side={sides[0]} />
          <div className="rounded-[8px] border border-brand-200 bg-brand-50 p-5">
            <p className="text-[12.5px] font-semibold uppercase tracking-[0.08em] text-brand-800">Shared in the project</p>
            <p className="mt-1 text-[15px] font-semibold text-ink-950">Package E2 · Electrical rough-in</p>
            <ul className="mt-4 space-y-2">
              {shared.map((x) => (
                <li key={x} className="flex gap-2 text-[14px] text-n-800"><Check className="mt-0.5 size-4 shrink-0 text-brand-700" aria-hidden="true" />{x}</li>
              ))}
            </ul>
          </div>
          <Private side={sides[1]} />
        </div>
        <ul className="mt-12 grid border-t border-n-200 sm:grid-cols-2 lg:grid-cols-5">
          {roles.map(([r, d]) => (
            <li key={r} className="border-b border-n-150 py-5 sm:pr-6 lg:border-b-0">
              <p className="text-[15px] font-semibold text-ink-950">{r}</p>
              <p className="mt-1.5 text-[14.5px] leading-6 text-n-600">{d}</p>
            </li>
          ))}
        </ul>
        {publicSecurityPrinciples.length > 0 && (
          <div className="mt-14 grid gap-8 rounded-[8px] bg-n-25 p-6 sm:p-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h3 className="t-h4 text-ink-950">Visibility for managers. Privacy for the people doing the work.</h3>
              <TextLink href="/security" className="mt-5">Security and Trust</TextLink>
            </div>
            <dl className="grid gap-6 sm:grid-cols-3 lg:col-span-8">
              {publicSecurityPrinciples.slice(0, 3).map((p) => (
                <div key={p.id}>
                  <dt className="text-[15px] font-semibold text-ink-950">{p.title}</dt>
                  <dd className="mt-1.5 text-[14.5px] leading-6 text-n-600">{p.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}
        <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
          <TextLink href="/collaboration">How shared projects work</TextLink>
          <TextLink href="/tour">Follow one package across companies</TextLink>
        </div>
      </div>
    </section>
  );
}

/* ═════════════ 8. Operational decisions ═════════════ */
export function Personas() {
  const personas = [
    { id: "exec", label: "Executive", who: "Paul Henry · Operations Director", needs: "Operational performance, project visibility and the exceptions that need a decision.", points: ["Portfolio health across every project", "Labour cost against budget, by project", "One list of exceptions — not twelve reports"], preview: <ReportingDemo /> },
    { id: "pm", label: "Project Manager", who: "Andre Campbell · Project Manager", needs: "Labour, progress and site activity on their projects, while there is still time to act.", points: ["Approved hours by cost code", "Daily reports and photos from every crew", "Early warning on labour overruns"], preview: <ProjectsDemo /> },
    { id: "super", label: "Site Supervisor", who: "Shanice Brown · Site Supervisor", needs: "Crew attendance, approvals, daily reports and safety incidents — from the site, not the office.", points: ["See who is on site right now", "Approve hours in one tap", "Report incidents and daily progress on the spot"], preview: <div className="flex justify-center gap-6 py-2"><PhoneFrame label="Supervisor approvals" className="w-[232px]"><MobileApprovals /></PhoneFrame><PhoneFrame label="Supervisor daily report" className="hidden w-[232px] sm:block"><MobileDailyReport /></PhoneFrame></div> },
    { id: "hr", label: "HR Manager", who: "Adaeze Nwosu · HR Manager", needs: "Employee records, attendance, leave and workforce compliance in one place.", points: ["Complete employee records and documents", "Leave requests routed and recorded", "Certification expiry before it becomes a problem"], preview: <screenComponents.workforce /> },
    { id: "fin", label: "Finance Manager", who: "Tavia Reid · Finance Manager", needs: "Approved hours, expenses, labour cost and payroll preparation without re-keying.", points: ["Only approved hours reach payroll preparation", "Expenses allocated to projects and cost codes", "Variances highlighted before handoff"], preview: <PayrollDemo /> },
    { id: "worker", label: "Field Worker", who: "Kemar Williams · Steel Fixer", needs: "Their assignment, a quick clock-in, simple submissions and a direct line to their supervisor.", points: ["Today's site and shift on the phone", "Clock in at the gate in seconds", "Submit expenses, leave and reports in a few taps"], preview: <div className="flex justify-center gap-6 py-2"><PhoneFrame label="Worker home" className="w-[232px]"><MobileHome /></PhoneFrame><PhoneFrame label="Worker shifts" className="hidden w-[232px] sm:block"><MobileSchedule /></PhoneFrame></div> },
  ];
  const panels = personas.map((p) => (
    <div key={p.id} className="grid gap-8 lg:grid-cols-[minmax(0,320px)_minmax(0,1fr)] lg:gap-10">
      <div>
        <p className="text-[13px] font-medium text-n-500">{p.who}</p>
        <p className="t-h4 mt-3 text-ink-950">{p.needs}</p>
        <ul className="mt-6 space-y-3">
          {p.points.map((x) => (
            <li key={x} className="flex gap-2.5 text-[15px] text-n-700"><Check className="mt-1 size-4 shrink-0 text-brand-600" aria-hidden="true" />{x}</li>
          ))}
        </ul>
      </div>
      <div className="min-w-0 rounded-[8px] border border-n-150 bg-n-25 p-3 sm:p-6">{p.preview}</div>
    </div>
  ));
  return (
    <section aria-labelledby="teams-title" className="section-y border-t border-n-150 bg-white">
      <div className="container-x">
        <SectionIntro id="teams-title" eyebrow="Operational decisions" title="Built for better operational decisions." lead="Verified attendance, workforce visibility, labour cost by project and payroll-ready hours. Each person sees the part of the operation they are responsible for, built from the same approved records." />
        <Tabs
          label="Roles"
          tabs={personas.map((p) => ({ id: p.id, label: p.label }))}
          panels={panels}
          layoutClassName="mt-12"
          listClassName="-mx-4 flex gap-1 overflow-x-auto border-b border-n-150 px-4 [scrollbar-width:none] sm:mx-0 sm:px-0"
          tabClass="relative h-11 shrink-0 whitespace-nowrap px-3.5 text-[14.5px] font-medium transition-colors after:absolute after:inset-x-3 after:-bottom-px after:h-0.5 after:rounded-full"
          tabActiveClass="text-ink-950 after:bg-brand-800"
          tabInactiveClass="text-n-500 hover:text-n-900 after:bg-transparent"
          panelClassName="mt-10 outline-none"
        />
      </div>
    </section>
  );
}

/* ═════════════ 9. Training, implementation and integrations ═════════════ */
export function Enablement() {
  const what: Record<string, string> = {
    accounting: "Costs by project",
    payroll: "Approved hours",
    payments: "Reimbursements",
    identity: "Worker identity",
    estimating: "Budgets and cost codes",
    procurement: "Field requests",
    documents: "Compliance files",
  };
  const connected = (cat: string) => availableIntegrations.some((i) => i.category === cat);
  return (
    <section aria-labelledby="enable-title" className="section-y border-t border-n-150">
      <div className="container-x">
        <SectionIntro id="enable-title" eyebrow="Getting started" title="Training, implementation and the tools you already use." lead="Axtara is introduced alongside the way your teams already work, with a rollout planned around your sites and people." />
        <div className="mt-14 grid gap-12 lg:grid-cols-3 lg:gap-0">
          <div className="lg:pr-10" data-reveal>
            <EditorialImage slot="training" className="aspect-[16/10] rounded-[6px]" sizes="(min-width: 1024px) 33vw, 100vw" />
            <h3 className="t-h4 mt-6 text-ink-950">Onboarding and implementation</h3>
            <p className="mt-3 text-[16px] leading-7 text-n-600">Implementation and onboarding are scoped with you and quoted separately, so you know what is included before you begin.</p>
            <TextLink href="/demo" className="mt-5">Plan your rollout</TextLink>
          </div>
          <div className="border-n-150 lg:border-l lg:px-10" data-reveal>
            <h3 className="t-h4 text-ink-950">Training and product guides</h3>
            <p className="mt-3 text-[16px] leading-7 text-n-600">Step-by-step guides for office teams, supervisors and field workers, written for the way construction teams use the product.</p>
            <ul className="mt-6 border-t border-n-200">
              <li className="border-b border-n-150 py-3"><Link href="/resources?category=product-guides" className="text-[15px] font-semibold text-brand-800 hover:underline">Product guides</Link></li>
              {appUrls.academy && (
                <li className="border-b border-n-150 py-3"><a href={appUrls.academy} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[15px] font-semibold text-brand-800 hover:underline">Axtara Academy <ArrowUpRight className="size-3.5" aria-hidden="true" /></a></li>
              )}
              <li className="border-b border-n-150 py-3"><Link href="/faq" className="text-[15px] font-semibold text-brand-800 hover:underline">Frequently asked questions</Link></li>
            </ul>
          </div>
          <div className="border-n-150 lg:border-l lg:pl-10" data-reveal>
            <h3 className="t-h4 text-ink-950">Integrations</h3>
            <p className="mt-3 text-[16px] leading-7 text-n-600">Approved records leave Axtara ready for the systems you already run. Tell us what you use and we will confirm how it connects.</p>
            <ul className="mt-6 border-t border-n-200">
              {integrationCategories.map((c) => (
                <li key={c.id} className="flex items-baseline justify-between gap-4 border-b border-n-150 py-3">
                  <span className="text-[15px] font-semibold text-ink-950">{c.name}</span>
                  <span className="text-right text-[13.5px] text-n-500">{connected(c.id) ? "Connected" : what[c.id]}</span>
                </li>
              ))}
            </ul>
            <TextLink href="/integrations" className="mt-5">Explore integrations</TextLink>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═════════════ 10. Resources ═════════════ */
export function ResourcesTeaser() {
  const items = visibleArticles().slice(0, 3);
  if (items.length === 0) return null;
  return (
    <section aria-labelledby="res-title" className="section-y border-t border-n-150 bg-white">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionIntro id="res-title" eyebrow="Resources" title="Practical guidance for running construction operations." />
          <TextLink href="/resources" className="shrink-0">All resources</TextLink>
        </div>
        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {items.map((a) => (
            <li key={a.slug} data-reveal>
              <Link href={`/resources/${a.slug}`} className="group flex h-full flex-col rounded-[8px] border border-n-150 bg-white p-6 transition-colors hover:border-n-300">
                <p className="t-eyebrow text-n-500">{categoryName(a.category)}</p>
                <h3 className="mt-4 text-[19px] font-semibold leading-snug tracking-[-0.012em] text-ink-950 group-hover:text-brand-800">{a.title}</h3>
                <p className="mt-3 text-[15px] leading-6 text-n-600">{a.summary}</p>
                <p className="mt-auto pt-6 text-[13.5px] text-n-500">{a.readingMinutes} min read</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ═════════════ 10. Pricing intro ═════════════ */
export function PricingIntro({ rateCards }: { rateCards: RateCard[] }) {
  return (
    <section aria-labelledby="pricing-title" className="section-y border-t border-n-150 bg-white">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionIntro id="pricing-title" eyebrow="Pricing" title="Subscriptions that grow with your workforce." lead="Sized by the projects your company manages and your own active workers. Published prices for the United States, Jamaica and Nigeria. Change your region in the header or footer." />
          <div className="flex shrink-0 flex-wrap gap-3">
            <LinkButton href="/pricing#plans-title" variant="secondary" arrow>Compare plans</LinkButton>
            <LinkButton href="/pricing">Estimate your subscription</LinkButton>
          </div>
        </div>
        <ol className="mt-14 grid gap-px overflow-hidden rounded-[8px] border border-n-150 bg-n-150 md:grid-cols-3" data-reveal>
          {plans.map((p, i) => (
            <li key={p.id} className={cn("flex flex-col p-7", i === 1 ? "bg-n-25" : "bg-white")}>
              <p className="flex items-center justify-between text-[20px] font-semibold tracking-[-0.02em] text-ink-950">
                {p.name}
                <span className="text-[12px] font-medium tracking-normal text-n-400">0{i + 1}</span>
              </p>
              <PlanPrice plan={p.id} rateCards={rateCards} compact className="mt-4" />
              <p className="mt-4 text-[14.5px] font-medium text-n-700">{p.forWhom}</p>
              <p className="mt-2 text-[14.5px] leading-6 text-n-600">{p.summary}</p>
              <Link href={`/pricing#plan-${p.id}`} className="mt-auto inline-flex items-center gap-1 pt-6 text-[14px] font-medium text-brand-800 hover:underline">
                {p.quotedOnly ? "Enterprise details" : "View plan"} <ArrowRight className="size-3.5" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ═════════════ 11. Final CTA ═════════════ */
export function FinalCta({
  title = "Bring greater clarity to the way you build.",
  lead = "See how Axtara can support your workforce, project teams and day-to-day operations.",
}: { title?: string; lead?: string }) {
  return (
    <section aria-labelledby="cta-title" className="dark-surface border-b border-white/10 bg-ink-950 text-white">
      <div className="container-x py-20 lg:py-28">
        <div className="max-w-3xl">
          <h2 id="cta-title" className="t-h1 text-white">{title}</h2>
          <p className="t-lead mt-6 max-w-xl text-white/72">{lead}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <LinkButton href="/demo" variant="light" size="lg">Request a Personalised Demo</LinkButton>
            <LinkButton href="/platform" variant="outline-light" size="lg">Explore the Platform</LinkButton>
          </div>
        </div>
      </div>
    </section>
  );
}
