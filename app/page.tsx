import Image from "next/image";
import Link from "next/link";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const github = "https://github.com/mikhailamcnamara-del";

// Update your copy and links here. For photos, add files to public/ and use
// paths such as "/me.jpg" or "/projects/my-project.webp".
type PortfolioImage = { src: string; alt: string };
type Project = {
  title: string;
  description: string;
  theme: "lilac" | "lime" | "pink" | "blue";
  image?: PortfolioImage;
  href?: string;
  tags?: string[];
};

const portfolio: {
  firstName: string;
  lastName: string;
  intro: string;
  bio: string;
  portrait?: PortfolioImage;
  skills: string[];
  projects: Project[];
  contact: string;
  links: { label: string; href: string }[];
} = {
  firstName: "Mikhaila",
  lastName: "McNamara",
  intro: "Add a short introduction.",
  bio: "Add your bio here.",
  skills: ["Your skill", "Your tool"],
  projects: [
    { title: "Project title", description: "Add a short project description.", theme: "lilac" },
    { title: "Project title", description: "Add a short project description.", theme: "lime" },
    { title: "Project title", description: "Add a short project description.", theme: "pink" },
    { title: "Project title", description: "Add a short project description.", theme: "blue" },
  ],
  contact: "",
  links: [{ label: "GitHub", href: github }],
};

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="shell site-header" id="top">
        <Link href="/" className="wordmark" aria-label="Mikhaila McNamara home">
          M<span>M</span>
        </Link>
        <nav aria-label="Main navigation" className="nav-links flex items-center">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact" className="nav-contact">Contact <Arrow /></a>
        </nav>
      </header>

      <main className="shell" id="main">
        <section className="hero isolate relative" aria-labelledby="hero-title">
          <div className="hero-art" aria-hidden="true">
            <Image
              src={`${basePath}/artwork/glass-study.webp`}
              alt=""
              fill
              preload
              sizes="(max-width: 700px) 100vw, (max-width: 1480px) 96vw, 1424px"
            />
          </div>

          <div className="hero-content relative">
            <h1 id="hero-title">
              {portfolio.firstName}{" "}
              <em>{portfolio.lastName}</em>
            </h1>
            <p>{portfolio.intro}</p>
            <a className="button button-dark" href="#work">View work <Arrow direction="down" /></a>
          </div>
        </section>

        <section className="gallery section-spacing" id="work" aria-labelledby="work-title">
          <div className="section-heading flex flex-wrap items-baseline justify-between">
            <h2 id="work-title">Selected work</h2>
            <a className="text-link" href={`${github}?tab=repositories`}>Repositories <Arrow /></a>
          </div>

          <div className="project-grid grid">
            {portfolio.projects.map((project, index) => (
              <ProjectCard key={index} project={project} />
            ))}
          </div>
        </section>

        <section className="about section-spacing grid" id="about" aria-labelledby="about-title">
          <div className="portrait">
            {portfolio.portrait ? (
              <PortfolioPhoto image={portfolio.portrait} sizes="(max-width: 700px) 100vw, 42vw" />
            ) : (
              <>
                <div className="portrait-art" aria-hidden="true" />
                <span className="image-label">Portrait</span>
              </>
            )}
          </div>
          <div className="about-content">
            <h2 id="about-title">About</h2>
            <p>{portfolio.bio}</p>
            {portfolio.skills.length > 0 && (
              <div className="skills">
                <h3>Skills &amp; tools</h3>
                <TagList tags={portfolio.skills} />
              </div>
            )}
          </div>
        </section>

        <section className="contact section-spacing" id="contact" aria-labelledby="contact-title">
          <div className="contact-art" aria-hidden="true" />
          <div className="contact-content relative">
            <h2 id="contact-title">Get in touch</h2>
            {portfolio.contact && <p>{portfolio.contact}</p>}
            <div className="contact-links flex flex-wrap">
              {portfolio.links.map(({ label, href }) => (
                <a key={href} className="button button-dark" href={href}>{label} <Arrow /></a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="shell site-footer flex flex-wrap items-center justify-between">
        <span>{portfolio.firstName} {portfolio.lastName}</span>
        <a className="text-link" href="#top">Back to top <Arrow direction="up" /></a>
      </footer>
    </>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card">
      <div className={`project-image theme-${project.theme}`}>
        {project.image ? (
          <PortfolioPhoto image={project.image} sizes="(max-width: 700px) 100vw, 48vw" />
        ) : (
          <>
            <div className="project-art" aria-hidden="true" />
            <span className="image-label">Project image</span>
          </>
        )}
      </div>
      <div className="project-details">
        <h3>
          {project.href ? <a href={project.href}>{project.title} <Arrow /></a> : project.title}
        </h3>
        <p>{project.description}</p>
        {project.tags && <TagList tags={project.tags} />}
      </div>
    </article>
  );
}

function PortfolioPhoto({ image, sizes }: { image: PortfolioImage; sizes: string }) {
  return <Image src={`${basePath}${image.src}`} alt={image.alt} fill sizes={sizes} />;
}

function TagList({ tags }: { tags: string[] }) {
  return <ul className="tags flex flex-wrap" role="list">{tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>;
}

function Arrow({ direction = "out" }: { direction?: "out" | "up" | "down" }) {
  return <span aria-hidden="true" className={`arrow arrow-${direction}`} />;
}
