import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/content/site";
import { Diagram } from "@/components/ui/Diagram";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { SectionHead } from "@/components/ui/SectionHead";
import styles from "./Work.module.scss";

const TOTAL = String(projects.length).padStart(2, "0");
const WORK_COUNT = projects.filter((project) => project.kind === "case-study").length;
const COUNT_WORDS = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];

// Full-width project rows: copy on one side, the architecture diagram on the other, alternating
export const Work = () => (
  <section id="work" className={`container ${styles.work}`} aria-labelledby="work-title">
    <SectionHead
      index="04"
      label="Selected work"
      aside="Quests completed"
      titleId="work-title"
      title={
        <>
          {COUNT_WORDS[projects.length] ?? projects.length} AI systems. <em>Shipped.</em>
        </>
      }
      intro={`${COUNT_WORDS[WORK_COUNT] ?? WORK_COUNT} built at KPIT Technologies, shown as redrawn architecture with no confidential code, data or client names. Open-source projects link to the full code.`}
    />
    <ol className={styles.list}>
      {projects.map((project) => (
        <li key={project.slug} className={styles.card} data-reveal>
          <div className={styles.meta}>
            <div className={styles.metaTop}>
              <span className={styles.number} aria-hidden="true">
                {project.index}
              </span>
              <span className="label">Quest {project.index} / {TOTAL}</span>
              {project.kind === "open-source" && <span className={styles.badge}>Open source</span>}
            </div>
            <h3 className={styles.title}>{project.title}</h3>
            <p className={styles.tagline}>{project.tagline}</p>
            <p className={styles.outcome}>{project.outcome}</p>
            <ul className={styles.chips} aria-label="Tech stack">
              {project.stack.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className={styles.links}>
              <Link href={`/work/${project.slug}`} className={styles.link}>
                Read case study <ArrowUpRight size={16} aria-hidden="true" />
                <span className="sr-only">: {project.title}</span>
              </Link>
              {project.repo && (
                <a href={project.repo} className={styles.repo} target="_blank" rel="noopener noreferrer">
                  <GithubIcon size={15} />{" "}
                  {project.kind === "open-source" ? "Source code on GitHub" : "Architecture on GitHub"}
                  <span className="sr-only">: {project.title} (opens in a new tab)</span>
                </a>
              )}
            </div>
          </div>
          <div className={styles.frame}>
            <div className={styles.frameBar} aria-hidden="true">
              <i />
              <i />
              <i />
              <span>quest_{project.index}.arch</span>
            </div>
            <div className={styles.frameBody}>
              <Diagram type={project.diagram} title={project.title} />
            </div>
          </div>
        </li>
      ))}
    </ol>
  </section>
);
