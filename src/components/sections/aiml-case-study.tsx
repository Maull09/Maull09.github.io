import Image from "next/image";
import { ExpandableImage } from "@/components/ui/expandable-image";
import type { AIMLStudy, Evidence, StudySection } from "@/content/aiml-case-study";
import type { Project } from "@/content/projects";
import type { Dictionary, Locale } from "@/i18n";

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
  if ("comparison" in diagram) {
    const id = locale === "id";
    return (
      <figure className="study-diagram study-diagram-comparison">
        <svg viewBox="0 0 480 330" role="img" aria-labelledby="fraud-diagram-title fraud-diagram-description">
          <title id="fraud-diagram-title">{id ? "Dua jalur klasifikasi FraudSense" : "Two FraudSense classification pipelines"}</title>
          <desc id="fraud-diagram-description">{id
            ? "Audio yang sama masuk ke Whisper ASR lalu Sailor2-8B pada jalur pertama, dan langsung ke Qwen2-Audio pada jalur kedua. Kedua hasil dibandingkan dengan weighted F1 dan analisis kesalahan."
            : "The same audio goes to Whisper ASR and then Sailor2-8B in the first pipeline, and directly to Qwen2-Audio in the second. Both outputs are compared using weighted F1 and error analysis."}</desc>
          <path d="M240 52v22H120v24M240 74h120v24M120 148v28M120 226v26h120v26M360 226v26H240" />
          <rect x="101" y="2" width="278" height="50" rx="6" />
          <text x="240" y="32" textAnchor="middle">{id ? "Audio percakapan bahasa Indonesia" : "Indonesian conversation audio"}</text>
          <rect x="9" y="98" width="222" height="50" rx="6" />
          <text x="120" y="119" textAnchor="middle">Whisper ASR</text>
          <text x="120" y="137" textAnchor="middle">{id ? "Audio menjadi transkrip" : "Audio to transcript"}</text>
          <rect x="9" y="176" width="222" height="50" rx="6" />
          <text x="120" y="197" textAnchor="middle">Sailor2-8B</text>
          <text x="120" y="215" textAnchor="middle">{id ? "Klasifikasi teks" : "Text classification"}</text>
          <rect x="249" y="98" width="222" height="128" rx="6" />
          <text x="360" y="158" textAnchor="middle">Qwen2-Audio</text>
          <text x="360" y="179" textAnchor="middle">{id ? "Klasifikasi audio langsung" : "Direct audio classification"}</text>
          <rect x="91" y="278" width="298" height="50" rx="6" />
          <text x="240" y="299" textAnchor="middle">{id ? "Evaluasi komparatif" : "Comparative evaluation"}</text>
          <text x="240" y="317" textAnchor="middle">{id ? "Weighted F1 dan analisis kesalahan" : "Weighted F1 and error analysis"}</text>
        </svg>
        <figcaption>{diagram.caption[locale]}</figcaption>
      </figure>
    );
  }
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

export function ProjectCaseStudy({ project, study, locale, related, messages }: {
  project: Project;
  study: Pick<AIMLStudy, "sections"> & Partial<Omit<AIMLStudy, "sections">>;
  locale: Locale;
  related: Project[];
  messages: Dictionary;
}) {
  const id = locale === "id";
  const image = project.image;
  const links = [...project.links, ...(study.links ?? [])];
  return (
    <div className="study-layout">
      {study.role && study.team && study.focus && <dl className="study-facts">
        <div><dt>{id ? "Peran" : "Role"}</dt><dd>{study.role[locale]}</dd></div>
        <div><dt>{id ? "Jenis proyek" : "Project type"}</dt><dd>{study.team[locale]}</dd></div>
        <div><dt>{id ? "Fokus" : "Focus"}</dt><dd>{study.focus[locale]}</dd></div>
        {study.achievement && <div><dt>{id ? "Pencapaian" : "Achievement"}</dt><dd>{study.achievement[locale]}</dd></div>}
      </dl>}
      <ul className="technology-list" aria-label={messages.controls.technologies}>
        {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
      </ul>
      <div className="project-links">
        {project.links.map(({ href, label }) => <a key={href} href={href}>{label[locale]}</a>)}
        {study.video && <a href="#walkthrough">{id ? "Tonton demo" : "Watch demo"}</a>}
      </div>
      {study.cover ? <EvidenceFigure evidence={study.cover} locale={locale} hero /> : image && (
        <figure className={`study-evidence${image.kind === "logo" ? " study-evidence-logo" : ""}`}>
          <ExpandableImage labels={messages.images} src={image.src} alt={image.alt[locale]} width={image.width} height={image.height}
            sizes={image.kind === "logo" ? "144px" : "(min-width: 1104px) 1040px, 100vw"} />
          {image.caption && <figcaption>{image.caption[locale]}{image.credit && <> <a href={image.credit.href}>{image.credit.label}</a></>}</figcaption>}
        </figure>
      )}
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
          {section.steps && (
            <ol className="architecture-flow" aria-label={section.title[locale]}>
              {section.steps.map((step) => <li key={step.en}>{step[locale]}</li>)}
            </ol>
          )}
          {section.walkthrough && study.video && (
            <figure className="study-evidence">
              <video controls playsInline preload="none" poster={study.video.poster.file} aria-label={id ? "Video demo produk" : "Product demo video"}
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
