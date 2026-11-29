import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/content/site";
import { Diagram } from "@/components/ui/Diagram";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { SectionHead } from "@/components/ui/SectionHead";
import styles from "./Work.module.scss";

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
          Five AI systems. <em>Shipped.</em>
        </>
      }
      intro="Built at KPIT Technologies. Shown as redrawn architecture, with no confidential code, data or client names."
    />
    <ol className={styles.list}>
      {projects.map((project) => (
        <li key={project.slug} className={styles.card} data-reveal>
          <div className={styles.meta}>
            <div className={styles.metaTop}>
              <span className={styles.number} aria-hidden="true">
                {project.index}
              </span>
              <span className="label">Quest {project.index} / 05</span>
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
              <a href={project.repo} className={styles.repo} target="_blank" rel="noopener noreferrer">
                <GithubIcon size={15} /> Architecture on GitHub
                <span className="sr-only">: {project.title} (opens in a new tab)</span>
              </a>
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
