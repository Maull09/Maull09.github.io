import { ExpandableImage } from "@/components/ui/expandable-image";
import { AIMLCaseStudy } from "@/components/sections/aiml-case-study";
import { notFound } from "next/navigation";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { projects } from "@/content/projects";
import { aimlCaseStudies } from "@/content/aiml-case-studies";
import { projectCaseStudies } from "@/content/project-case-studies";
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
  const image = project.image;
  const study = projectCaseStudies[project.id];
  const detailedStudy = aimlCaseStudies[project.id];
  const related = projects.filter((item) => item.id !== project.id)
    .map((item) => ({ item, score: item.technologies.filter((technology) => project.technologies.includes(technology)).length }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
  const sections = [
    { title: labels.problem, text: study.problem[locale] },
    { title: labels.decisions, text: study.decisions[locale] },
    { title: labels.contribution, text: project.contribution[locale] },
    { title: labels.workflow, text: project.workflow[locale], architecture: project.architecture },
    { title: labels.context, text: project.context[locale] },
    { title: labels.limitations, text: study.limitations[locale] },
  ];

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
          {detailedStudy ? <AIMLCaseStudy project={project} study={detailedStudy} locale={locale} related={related.map(({ item }) => item)} /> : <>
          {image && (
            <figure className={`project-cover${image.kind === "logo" ? " project-cover-logo" : ""}`}>
              <ExpandableImage labels={messages.images} src={image.src} alt={image.alt[locale]} width={image.width} height={image.height}
                sizes={image.kind === "logo" ? "144px" : "(min-width: 1104px) 1040px, 100vw"} />
              {image.caption && <figcaption>{image.caption[locale]}{image.credit && <> <a href={image.credit.href}>{image.credit.label}</a></>}</figcaption>}
            </figure>
          )}
          <div className="project-page-content">
            <div>
              <section aria-labelledby="system-flow">
                <h2 id="system-flow">{labels.diagram}</h2>
                <p>{labels.diagramHelp}</p>
                <ol className="case-study-flow">
                  {study.steps.map((step, index) => (
                    <li key={step.en}>
                      <details>
                        <summary>{step[locale]}</summary>
                        <p>{[study.problem[locale], project.workflow[locale], study.limitations[locale]][index]}</p>
                      </details>
                    </li>
                  ))}
                </ol>
              </section>
              {sections.map(({ title, text, architecture }) => (
                <section key={title}>
                  <h2>{title}</h2>
                  <p>{text}</p>
                  {architecture && (
                    <ol className="architecture-flow" aria-label={labels.architecture}>
                      {architecture.map((step) => <li key={step}>{step}</li>)}
                    </ol>
                  )}
                </section>
              ))}
            </div>
            <aside>
              <section>
                <h2>{messages.controls.technologies}</h2>
                <ul className="technology-list">
                  {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
                </ul>
              </section>
              <section>
                <h2>{labels.resources}</h2>
                <p>{labels.sourceHelp}</p>
                <div className="project-links">
                  {project.links.map(({ href, label }) => <a key={href} href={href}>{label[locale]}</a>)}
                </div>
              </section>
              {related.length > 0 && (
                <section>
                  <h2>{labels.related}</h2>
                  <div className="project-links">
                    {related.map(({ item }) => <a key={item.id} href={`/${locale}/projects/${item.id}/`}>{item.title}</a>)}
                  </div>
                </section>
              )}
            </aside>
          </div>
          </>}
        </article>
      </main>
    </>
  );
}
