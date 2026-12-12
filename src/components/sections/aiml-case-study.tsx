import Image from "next/image";
import type { AIMLStudy, Evidence, StudySection } from "@/content/aiml-case-study";
import type { Project } from "@/content/projects";
import type { Locale } from "@/i18n";

function EvidenceFigure({ evidence, locale, hero }: { evidence: Evidence; locale: Locale; hero?: boolean }) {
  return (
    <figure className="study-evidence">
      <Image src={evidence.file} alt={evidence.alt[locale]} width={evidence.width} height={evidence.height}
        loading={hero ? "eager" : "lazy"} sizes={hero ? "(min-width: 1104px) 1040px, 100vw" : "(min-width: 768px) 520px, 100vw"} />
      <figcaption>{evidence.caption[locale]}</figcaption>
    </figure>
  );
}

function ArchitectureDiagram({ diagram, locale }: { diagram: NonNullable<StudySection["diagram"]>; locale: Locale }) {
  return (
    <figure className="study-diagram">
      <svg viewBox={`0 0 360 ${diagram.nodes.length * 61 - 15}`} role="img" aria-label={diagram.nodes.map((node) => node[locale]).join(" → ")}>
        {diagram.nodes.map((node, index) => {
          const y = index * 61;
          return (
            <g key={node.en}>
              <rect x="1" y={y + 1} width="358" height="44" rx="4" />
              <text x="180" y={y + 28} textAnchor="middle">{node[locale]}</text>
              {index < diagram.nodes.length - 1 && <path d={`M180 ${y + 45}v15m-4-4 4 4 4-4`} />}
            </g>
          );
        })}
      </svg>
      <figcaption>{diagram.caption[locale]}</figcaption>
    </figure>
  );
}

export function AIMLCaseStudy({ project, study, locale, related }: {
  project: Project;
  study: AIMLStudy;
  locale: Locale;
  related: Project[];
}) {
  const id = locale === "id";
  const links = [...project.links, ...(study.links ?? [])];
  return (
    <div className="study-layout">
      <dl className="study-facts">
        <div><dt>{id ? "Peran" : "Role"}</dt><dd>{study.role[locale]}</dd></div>
        <div><dt>{id ? "Jenis proyek" : "Project type"}</dt><dd>{study.team[locale]}</dd></div>
        <div><dt>{id ? "Fokus" : "Focus"}</dt><dd>{study.focus[locale]}</dd></div>
      </dl>
      <ul className="technology-list" aria-label={id ? "Teknologi" : "Technologies"}>
        {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
      </ul>
      <div className="project-links">
        {project.links.map(({ href, label }) => <a key={href} href={href}>{label[locale]}</a>)}
        {study.video && <a href="#walkthrough">{id ? "Tonton demo" : "Watch demo"}</a>}
      </div>
      <EvidenceFigure evidence={study.cover} locale={locale} hero />
      <nav className="study-contents" aria-label={id ? "Daftar isi" : "Contents"}>
        <h2>{id ? "Daftar isi" : "Contents"}</h2>
        <ol>
          {study.sections.map((section) => <li key={section.id}><a href={`#${section.id}`}>{section.title[locale]}</a></li>)}
        </ol>
      </nav>
      {study.sections.map((section, index) => (
        <section key={section.id} className="study-section" aria-labelledby={section.id}>
          <h2 id={section.id}>{String(index + 1).padStart(2, "0")}. {section.title[locale]}</h2>
          {section.paragraphs.map((paragraph) => <p key={paragraph.en}>{paragraph[locale]}</p>)}
          {section.walkthrough && study.video && (
            <figure className="study-evidence">
              <video controls playsInline preload="none" poster={study.video.poster.file} aria-label={study.video.caption[locale]}
                width={study.video.poster.width} height={study.video.poster.height}>
                <source src={study.video.file} type="video/mp4" />
                <a href={study.video.file}>{id ? "Unduh video" : "Download video"}</a>
              </video>
              <figcaption>{study.video.caption[locale]}</figcaption>
            </figure>
          )}
          {section.diagram && <ArchitectureDiagram diagram={section.diagram} locale={locale} />}
          {section.evidence && (
            <div className="study-gallery">
              {section.evidence.map((evidence) => <EvidenceFigure key={evidence.file} evidence={evidence} locale={locale} />)}
            </div>
          )}
        </section>
      ))}
      <section className="study-section" aria-labelledby="project-links">
        <h2 id="project-links">{id ? "Tautan proyek" : "Project links"}</h2>
        <div className="project-links">{links.map(({ href, label }) => <a key={href} href={href}>{label[locale]}</a>)}</div>
        {related.length > 0 && (
          <>
            <h3>{id ? "Proyek terkait" : "Related projects"}</h3>
            <div className="project-links">
              {related.map(({ id, title }) => <a key={id} href={`/${locale}/projects/${id}/`}>{title}</a>)}
            </div>
          </>
        )}
      </section>
    </div>
  );
}
