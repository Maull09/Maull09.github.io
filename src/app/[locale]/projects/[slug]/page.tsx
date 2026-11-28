import Image from "next/image";
import { notFound } from "next/navigation";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { projects } from "@/content/projects";
import { getDictionary, hasLocale, locales } from "@/i18n";
import { projectMetadata } from "@/seo/portfolio";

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
  const sections = [
    { title: labels.contribution, text: project.contribution[locale] },
    { title: labels.workflow, text: project.workflow[locale], architecture: project.architecture },
    { title: labels.context, text: project.context[locale] },
  ];

  return (
    <>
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
            <p className="project-page-description">{project.description[locale]}</p>
          </header>
          {image && (
            <figure className={`project-cover${image.kind === "logo" ? " project-cover-logo" : ""}`}>
              <Image src={image.src} alt={image.alt[locale]} width={image.width} height={image.height}
                sizes={image.kind === "logo" ? "144px" : "(min-width: 1104px) 1040px, 100vw"} />
            </figure>
          )}
          <div className="project-page-content">
            <div>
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
                <div className="project-links">
                  {project.links.map(({ href, label }) => <a key={href} href={href}>{label[locale]}</a>)}
                </div>
              </section>
            </aside>
          </div>
        </article>
      </main>
    </>
  );
}
