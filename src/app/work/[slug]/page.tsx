import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { ProjectPlaceholder } from "@/components/projects/ProjectPlaceholder";
import { getProjectBySlug, projects } from "@/data/projects";
import { site } from "@/data/site";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: `${project.name} | ${site.name}`,
    description: project.description,
  };
}

const scopeLabel = {
  independent: "Independent full-stack ownership",
  team: "Team contribution on an existing product",
  frontend: "Frontend and integration focus",
  mobile: "Mobile ownership with platform contributions",
} as const;

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <>
      <Navbar />
      <main className="flex-1 pt-20">
        <article className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
          <Link
            href="/#work"
            className="mb-8 inline-flex items-center gap-2 text-sm text-text-secondary transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" aria-hidden />
            Back to work
          </Link>

          <header className="mb-10 max-w-3xl">
            <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-electric uppercase">
              Case Study
            </p>
            <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
              {project.name}
            </h1>
            {project.shortName ? (
              <p className="mt-2 text-lg text-text-muted">{project.shortName}</p>
            ) : null}
            <p className="mt-4 text-lg leading-relaxed text-text-secondary">
              {project.tagline}
            </p>
            <p className="mt-4 inline-flex rounded-full border border-electric/20 bg-electric/10 px-3 py-1.5 text-xs text-electric">
              {scopeLabel[project.contributionScope]}
            </p>
          </header>

          <div className="mb-12 overflow-hidden rounded-2xl border border-electric/15">
            <ProjectPlaceholder project={project} featured className="min-h-[18rem] rounded-none border-0 sm:min-h-[22rem]" />
          </div>

          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_16rem]">
            <div className="space-y-10">
              <section>
                <h2 className="mb-3 text-xl font-semibold text-foreground">Overview</h2>
                <p className="leading-relaxed text-text-secondary">{project.overview}</p>
              </section>

              <section>
                <h2 className="mb-3 text-xl font-semibold text-foreground">
                  Problem & requirements
                </h2>
                <p className="leading-relaxed text-text-secondary">{project.problem}</p>
              </section>

              <section>
                <h2 className="mb-3 text-xl font-semibold text-foreground">
                  My responsibilities
                </h2>
                <ul className="space-y-2">
                  {project.responsibilities.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 text-text-secondary before:mt-2 before:size-1.5 before:shrink-0 before:rounded-full before:bg-electric before:content-['']"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h2 className="mb-3 text-xl font-semibold text-foreground">
                  Technical implementation
                </h2>
                <ul className="space-y-2">
                  {project.technicalImplementation.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 text-text-secondary before:mt-2 before:size-1.5 before:shrink-0 before:rounded-full before:bg-violet before:content-['']"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h2 className="mb-3 text-xl font-semibold text-foreground">Key features</h2>
                <ul className="grid gap-2 sm:grid-cols-2">
                  {project.keyFeatures.map((item) => (
                    <li
                      key={item}
                      className="rounded-xl border border-electric/12 bg-navy-surface/40 px-4 py-3 text-sm text-text-secondary"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h2 className="mb-3 text-xl font-semibold text-foreground">
                  Challenges & solutions
                </h2>
                <div className="space-y-4">
                  {project.challenges.map((item) => (
                    <div
                      key={item.challenge}
                      className="rounded-2xl border border-electric/12 bg-navy-surface/35 p-5"
                    >
                      <p className="text-sm font-medium text-foreground">
                        Challenge
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-text-secondary">
                        {item.challenge}
                      </p>
                      <p className="mt-4 text-sm font-medium text-electric">Solution</p>
                      <p className="mt-1 text-sm leading-relaxed text-text-secondary">
                        {item.solution}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
              <div className="rounded-2xl border border-electric/15 bg-navy-surface/40 p-5">
                <h2 className="mb-3 text-sm font-semibold tracking-wide text-foreground uppercase">
                  Technology stack
                </h2>
                <ul className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full border border-electric/20 bg-navy-deep/50 px-3 py-1.5 text-xs text-text-secondary"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-electric/15 bg-navy-surface/40 p-5">
                <h2 className="mb-3 text-sm font-semibold tracking-wide text-foreground uppercase">
                  Contributions
                </h2>
                <ul className="space-y-2">
                  {project.contributions.map((item) => (
                    <li key={item} className="text-sm leading-relaxed text-text-secondary">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href={`mailto:${site.email}?subject=${encodeURIComponent(`About ${project.name}`)}`}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-accent px-5 py-3 text-sm font-semibold text-white"
              >
                Discuss this project
                <ArrowUpRight className="size-4" aria-hidden />
              </Link>
            </aside>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
