import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects } from "@/content/site";
import { Diagram } from "@/components/ui/Diagram";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { RevealRoot } from "@/components/RevealRoot";
import styles from "./page.module.scss";

export const generateStaticParams = () => projects.map((project) => ({ slug: project.slug }));

const findProject = (slug: string) => projects.find((project) => project.slug === slug);

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = findProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.tagline,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: { title: project.title, description: project.tagline, url: `/work/${project.slug}` },
  };
}

export default async function CaseStudy({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = findProject(slug);
  if (!project) notFound();

  const isOpenSource = project.kind === "open-source";
  const position = projects.indexOf(project);
  const next = projects[(position + 1) % projects.length];

  return (
    <RevealRoot>
      <article className={`container ${styles.page}`}>
        <Link href="/#work" className={styles.back}>
          <ArrowLeft size={16} aria-hidden="true" /> All work
        </Link>

        <header className={styles.header}>
          <span className="label" data-scramble>
            Quest {project.index} / {String(projects.length).padStart(2, "0")} ·{" "}
            {isOpenSource ? "Open source" : "Case study"}
          </span>
          <h1 className={styles.title} data-split>
            {project.title}
          </h1>
          <p className={styles.tagline} data-reveal>
            {project.tagline}
          </p>
          <ul className={styles.chips} data-reveal>
            {project.stack.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          {project.repo && (
            <a href={project.repo} className={styles.repoButton} target="_blank" rel="noopener noreferrer" data-reveal>
              <GithubIcon size={18} />
              <span>
                <strong>{isOpenSource ? "Source code on GitHub" : "Full case study on GitHub"}</strong>
                <small>
                  {isOpenSource
                    ? "MIT licence: code, tests, demo and design decisions"
                    : "Architecture, pipeline and design decisions"}
                </small>
              </span>
              <ArrowUpRight size={18} aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          )}
        </header>

        <figure className={styles.figure} data-reveal>
          <Diagram type={project.diagram} title={project.title} />
          <figcaption className="label">
            {isOpenSource
              ? "Architecture overview. The full code is on GitHub."
              : "Redrawn architecture. No confidential code, data or client details."}
          </figcaption>
        </figure>

        {project.image && (
          <figure className={styles.shot} data-reveal>
            <Image
              src={project.image.src}
              alt={project.image.alt}
              width={project.image.width}
              height={project.image.height}
              sizes="(min-width: 1200px) 70vw, 100vw"
              quality={85}
            />
            <figcaption className="label">Real output from the demo run</figcaption>
          </figure>
        )}

        <div className={styles.body}>
          <section className={styles.block} data-reveal>
            <h2 className="label">01 / Challenge</h2>
            <p>{project.challenge}</p>
          </section>
          <section className={styles.block} data-reveal>
            <h2 className="label">02 / Approach</h2>
            <ol className={styles.steps}>
              {project.approach.map((step, index) => (
                <li key={step}>
                  <span className="label">{String(index + 1).padStart(2, "0")}</span>
                  <p>{step}</p>
                </li>
              ))}
            </ol>
          </section>
          <section className={styles.block} data-reveal>
            <h2 className="label">03 / Outcome</h2>
            <p>{project.outcome}</p>
          </section>
          <section className={styles.block} data-reveal>
            <h2 className="label">04 / What I&apos;d reuse for your project</h2>
            <p>{project.reuse}</p>
          </section>
        </div>

        <nav className={styles.nextWrap} aria-label="Next case study">
          <Link href={`/work/${next.slug}`} className={styles.next}>
            <span className="label">Next quest · {next.index}</span>
            <span className={styles.nextTitle}>
              {next.title} <ArrowUpRight aria-hidden="true" />
            </span>
          </Link>
          <Link href="/#contact" className={styles.cta}>
            Need something like this? Start a project <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </nav>
      </article>
    </RevealRoot>
  );
}
