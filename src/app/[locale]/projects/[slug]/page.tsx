import { ProjectCaseStudy } from "@/components/sections/aiml-case-study";
import { notFound } from "next/navigation";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { projects } from "@/content/projects";
import { aimlCaseStudies } from "@/content/aiml-case-studies";
import { projectCaseStudies } from "@/content/project-case-studies";
import { projectEditorialNotes } from "@/content/project-editorial-notes";
import { profile } from "@/content/profile";
import { getDictionary, hasLocale, locales } from "@/i18n";
import { projectMetadata, projectStructuredData, serializeJsonLd } from "@/seo/portfolio";

type ProjectPageProps = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ id }) => ({ slug: id }));
}

async function getProjectPage(params: ProjectPageProps["params"]) {
  const { locale, slug } = await params;
  const project = projects.find(({ id }) => id === slug);
  if (!hasLocale(locale) || !project) notFound();
  return { locale, project };
}

export async function generateMetadata({ params }: ProjectPageProps) {
  const { locale, project } = await getProjectPage(params);
  return projectMetadata(project, locale);
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { locale, project } = await getProjectPage(params);
  const messages = getDictionary(locale);
  const labels = messages.projects;
  const study = projectCaseStudies[project.id];
  const detailedStudy = aimlCaseStudies[project.id];
  const notes = projectEditorialNotes[project.id];
  const related = projects.filter((item) => item.id !== project.id)
    .map((item) => ({ item, score: item.technologies.filter((technology) => project.technologies.includes(technology)).length }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
  const caseStudy = detailedStudy ?? {
    sections: [
      { id: "context", title: { en: "Project context", id: "Konteks proyek" }, paragraphs: [study.problem] },
      { id: "walkthrough", title: { en: "Technical workflow", id: "Alur teknis" },
        paragraphs: notes ? [project.workflow, notes.workflow] : [project.workflow] },
      { id: "system-flow", title: { en: "System flow", id: "Alur sistem" }, paragraphs: [],
        steps: project.architecture?.map((step) => ({ en: step, id: step })) ?? study.steps },
      { id: "decisions", title: { en: "Technical decisions", id: "Keputusan teknis" },
        paragraphs: notes ? [study.decisions, notes.decisions] : [study.decisions] },
      { id: "evaluation", title: { en: "Results & context", id: "Hasil dan konteks" }, paragraphs: [project.context] },
      { id: "contributions", title: { en: "Role & contribution", id: "Peran dan kontribusi" }, paragraphs: [project.contribution] },
      { id: "limitations", title: { en: "Limitations & future evaluation", id: "Batasan dan evaluasi lanjutan" },
        paragraphs: notes ? [study.limitations, notes.nextEvaluation] : [study.limitations] },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(projectStructuredData(project, locale)) }} />
      <a href="#main-content" className="skip-link">{messages.controls.skipNavigation}</a>
      <header className="project-page-bar site-container">
        <a className="project-back" href={`/${locale}/#project-${project.id}`}>{labels.backToProjects}</a>
        <nav className="language-switcher" aria-label={messages.controls.language}>
          {locales.map((language) => (
            <a key={language} href={`/${language}/projects/${project.id}/`} hrefLang={language} lang={language}
              aria-label={language === "id" ? "Bahasa Indonesia" : "English"}
              aria-current={language === locale ? "page" : undefined}>
              {language.toUpperCase()}
            </a>
          ))}
        </nav>
        <ThemeToggle messages={messages.theme} />
      </header>
      <main id="main-content" className="site-container project-page">
        <article>
          <header className="project-page-intro">
            <p>{project.category[locale]}{project.year && ` · ${project.year}`}</p>
            <h1>{project.title}</h1>
            <p className="case-study-topic">{study.topic[locale]}</p>
            <p className="project-page-description">{project.description[locale]}</p>
            <p>{labels.writtenBy} <a href={`/${locale}/#about`}>{profile.name}</a></p>
          </header>
          <ProjectCaseStudy project={project} study={caseStudy} locale={locale} messages={messages}
            related={related.map(({ item }) => item)} />
        </article>
      </main>
    </>
  );
}
