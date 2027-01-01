import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CAREER_JOBS, getJobById } from "@/content/career";

export function generateStaticParams() {
  return CAREER_JOBS.map((job) => ({ id: job.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const job = getJobById(id);
  if (!job) {
    return { title: "Job Not Found — Telemko" };
  }
  return {
    title: `${job.title} — Telemko Careers`,
    description: job.description,
  };
}

function JobDetailFallback() {
  return (
    <section className="border-b border-border bg-surface py-12 lg:py-16">
      <div className="mx-auto max-w-[1360px] space-y-4 px-6 lg:px-10">
        <div className="h-5 w-36 rounded bg-border/60" />
        <div className="h-12 w-96 max-w-full rounded bg-border/60" />
        <div className="h-24 w-full max-w-2xl rounded bg-border/60" />
      </div>
    </section>
  );
}

async function JobDetailContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const job = getJobById(id);

  if (!job) {
    notFound();
  }

  return (
    <section className="border-b border-border bg-surface py-12 lg:py-16">
      <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
        <Link
          href="/career"
          className="text-sm font-semibold text-brand hover:underline"
        >
          ← Back to Careers
        </Link>

        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-[1.4fr_1fr]">
          <div className="flex flex-col justify-center">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-brand">
              {job.department} · {job.type}
            </p>
            <h1 className="mt-2.5 text-3xl font-bold leading-tight tracking-[-0.025em] text-foreground sm:text-4xl lg:text-5xl">
              {job.title}
            </h1>
            <p className="mt-4 text-[16px] leading-relaxed text-muted">
              {job.description}
            </p>

            <div className="mt-7 border-t border-border pt-6">
              <h2 className="text-sm font-semibold text-foreground">
                Responsibilities
              </h2>
              <p className="mt-2.5 text-[15px] leading-relaxed text-foreground/90">
                {job.details}
              </p>
            </div>

            <dl className="mt-7 grid grid-cols-1 gap-x-6 gap-y-4 border-y border-border py-5 sm:grid-cols-3">
              <div>
                <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-brand">
                  Location
                </dt>
                <dd className="mt-1 text-sm font-semibold text-foreground">
                  {job.location}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-brand">
                  Job Type
                </dt>
                <dd className="mt-1 text-sm font-semibold text-foreground">
                  {job.type}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-brand">
                  Application Deadline
                </dt>
                <dd className="mt-1 text-sm font-semibold text-foreground">
                  {job.deadline}
                </dd>
              </div>
            </dl>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={`mailto:${job.applyEmail}?subject=Application for ${job.title}`}
                className="inline-flex h-11 items-center justify-center rounded-[5px] bg-brand px-7 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
              >
                Apply Now
              </a>
              <Link
                href="/career"
                className="inline-flex h-11 items-center justify-center rounded-[5px] border border-border-strong px-6 text-sm font-semibold text-foreground transition-colors hover:bg-background"
              >
                View Other Jobs
              </Link>
            </div>
          </div>

          <aside className="flex flex-col justify-center">
            <div className="rounded-lg border border-border bg-white p-6">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-brand">
                Requirements
              </p>
              <ul className="mt-4 space-y-3 text-[14.5px] text-foreground/90">
                {job.requirements.map((req) => (
                  <li key={req} className="flex items-start gap-3">
                    <svg
                      className="mt-0.5 h-5 w-5 shrink-0 text-brand"
                      viewBox="0 0 16 16"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M3.5 8.5l3 3 6-6.5"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default function JobDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 bg-background">
        <Suspense fallback={<JobDetailFallback />}>
          <JobDetailContent params={params} />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
