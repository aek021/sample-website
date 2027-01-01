import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CAREER_JOBS } from "@/content/career";

export const metadata: Metadata = {
  title: "Career — Telemko",
  description: "Join the Telemko team. Explore open positions and grow with us.",
};

const DEPARTMENTS = ["All", "Engineering", "Operations", "Marketing"];
const LOCATIONS = ["All", "Remote / Lithuania", "On-site / Field", "On-site / Vilnius"];
const TYPES = ["All", "Full-time", "Part-time", "Contract"];

export default function CareerPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 bg-background">
        {/* Hero */}
        <section className="border-b border-border bg-surface py-16 lg:py-20">
          <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-brand">
              Careers
            </p>
            <h1 className="mt-2.5 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Join the Telemko Team
            </h1>
            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted">
              Help us build the future of fleet management. Explore open positions below and apply today.
            </p>
          </div>
        </section>

        {/* Job Listings with Filters */}
        <section className="py-16 lg:py-20">
          <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
            <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <h2 className="text-2xl font-bold tracking-tight text-foreground">
                Open Positions
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              {DEPARTMENTS.map((dept) => (
                <div key={dept}>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">
                    Department
                  </p>
                  <select
                    defaultValue={dept}
                    className="mt-2 w-full rounded-[5px] border border-border bg-surface px-4 py-3 text-sm text-foreground"
                  >
                    <option value={dept}>{dept}</option>
                  </select>
                </div>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
              {CAREER_JOBS.map((job) => (
                <div
                  key={job.id}
                  className="rounded-lg border border-border bg-surface p-6 shadow-sm transition-all hover:border-brand/50 hover:shadow-md"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h2 className="text-xl font-bold text-foreground">
                        <Link href={`/career/${job.id}`}>{job.title}</Link>
                      </h2>
                      <p className="mt-1 text-sm text-muted">
                        {job.department} · {job.location} · {job.type}
                      </p>
                    </div>
                    <span className="rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold text-brand">
                      Open
                    </span>
                  </div>

                  <p className="mt-4 text-[15px] leading-relaxed text-muted">
                    {job.description}
                  </p>

                  <p className="mt-3 text-sm">
                    <span className="font-semibold text-foreground">
                      Deadline:{" "}
                    </span>
                    <span className="text-muted">{job.deadline}</span>
                  </p>

                  <div className="mt-6">
                    <Link
                      href={`/career/${job.id}`}
                      className="group/btn inline-flex h-11 items-center justify-center gap-2.5 rounded-[5px] border border-border-strong bg-white px-6 text-sm font-semibold text-foreground transition-all duration-200 hover:border-brand-hover hover:bg-brand-hover hover:text-white"
                    >
                      <span>Know More</span>
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 16 16"
                        fill="none"
                        aria-hidden="true"
                        className="transition-transform duration-200 group-hover/btn:translate-x-1"
                      >
                        <path
                          d="M3.5 8h9M9 4.5L12.5 8 9 11.5"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}