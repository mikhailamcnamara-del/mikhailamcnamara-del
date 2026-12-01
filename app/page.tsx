import Image from "next/image";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const github = "https://github.com/mikhailamcnamara-del";

type PortfolioImage = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
};

type Project = {
  title: string;
  description?: string;
  image?: PortfolioImage;
  href?: string;
};

// Add your photographs to public/studio/ and use a path such as
// "/studio/painting.webp". The root README can show the same files on GitHub.
const portfolio: {
  name: string;
  intro: string;
  cover: PortfolioImage;
  coverDetail?: PortfolioImage;
  work: PortfolioImage[];
  studio: PortfolioImage[];
  portrait?: PortfolioImage;
  bio: string;
  projects: Project[];
  links: { label: string; href: string }[];
} = {
  name: "Mikhaila McNamara",
  intro: "",
  cover: {
    src: "/studio/studio.webp",
    alt: "Mikhaila drawing on a large canvas with black, orange, and blue forms",
    width: 1750,
    height: 1094,
  },
  coverDetail: {
    src: "/studio/red-portrait.webp",
    alt: "Mikhaila in a red hood in front of a red wall",
    width: 1750,
    height: 1094,
  },
  work: [
    {
      src: "/studio/black-relief.webp",
      alt: "Tall black relief with ridges, raised shapes, and a folded lower edge on a gallery wall",
      width: 1200,
      height: 1200,
    },
    {
      src: "/studio/multicolor-canvas.webp",
      alt: "Multicolored abstract painting with a large circular form on a textured white canvas",
      width: 1126,
      height: 1480,
    },
    {
      src: "/studio/striped-canvas.webp",
      alt: "Large abstract canvas with dark teal and purple forms, copper stripes, and red accents",
      width: 1280,
      height: 1920,
    },
  ],
  studio: [
    {
      src: "/studio/studio-at-canvas.webp",
      alt: "Mikhaila sitting on the studio floor and drawing on a large abstract canvas with copper stripes and deep teal forms",
      width: 1156,
      height: 1735,
    },
    {
      src: "/studio/canvas-detail.webp",
      alt: "Close view of a canvas with black lines over copper and green",
      width: 1750,
      height: 1094,
    },
    {
      src: "/studio/painting-process.webp",
      alt: "A hand making pink marks on a painting with copper and green areas",
      width: 1599,
      height: 999,
    },
  ],
  portrait: {
    src: "/studio/portrait.webp",
    alt: "Mikhaila looking over her shoulder against a dark backdrop",
    width: 1550,
    height: 1550,
  },
  bio: "",
  projects: [],
  links: [
    { label: "mikhailamcnamara@gmail.com", href: "mailto:mikhailamcnamara@gmail.com" },
    { label: "GitHub profile", href: github },
  ],
};

const repository = `${github}/gitfolio#readme`;

export default function Home() {
  const hasAbout = Boolean(portfolio.portrait || portfolio.bio);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="shell site-header" id="top">
        <a className="text-link" href={repository}>View on GitHub <Arrow /></a>
        <nav aria-label="Portfolio" className="site-nav">
          {portfolio.work.length > 0 && <a href="#work">Work</a>}
          {portfolio.studio.length > 0 && <a href="#studio">Studio</a>}
          {portfolio.projects.length > 0 && <a href="#projects">Projects</a>}
          {hasAbout && <a href="#about">About</a>}
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main className="shell" id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="masthead">
            <h1 id="hero-title">{portfolio.name}</h1>
            {portfolio.intro && <p>{portfolio.intro}</p>}
          </div>

          <div className={portfolio.coverDetail ? "hero-spread" : "hero-spread hero-spread-single"}>
            <figure>
              <PortfolioPhoto image={portfolio.cover} sizes="(max-width: 740px) 100vw, 70vw" preload />
            </figure>
            {portfolio.coverDetail && (
              <figure className="cover-detail">
                <PortfolioPhoto image={portfolio.coverDetail} sizes="(max-width: 740px) 48vw, 28vw" />
              </figure>
            )}
          </div>
        </section>

        {portfolio.work.length > 0 && <PhotoSection id="work" title="Selected work" images={portfolio.work} />}
        {portfolio.studio.length > 0 && <PhotoSection id="studio" title="In the studio" images={portfolio.studio} />}

        {portfolio.projects.length > 0 && (
          <section className="section" id="projects" aria-labelledby="projects-title">
            <h2 id="projects-title">Projects</h2>
            {portfolio.projects.map((project, index) => (
              <article className="project" key={index}>
                <div>
                  <h3>{project.href ? <a href={project.href}>{project.title} <Arrow /></a> : project.title}</h3>
                  {project.description && <p>{project.description}</p>}
                </div>
                {project.image && <PortfolioPhoto image={project.image} sizes="(max-width: 740px) 100vw, 48vw" />}
              </article>
            ))}
          </section>
        )}

        {hasAbout && (
          <section className="section about" id="about" aria-labelledby="about-title">
            <div>
              <h2 id="about-title">About</h2>
              {portfolio.bio && <p>{portfolio.bio}</p>}
            </div>
            {portfolio.portrait && <PortfolioPhoto image={portfolio.portrait} sizes="(max-width: 740px) 100vw, 42vw" />}
          </section>
        )}

        <section className="section contact" id="contact" aria-labelledby="contact-title">
          <h2 id="contact-title">Contact</h2>
          <ul className="contact-links" role="list">
            {portfolio.links.map(({ label, href }) => (
              <li key={href}><a className="text-link" href={href}>{label} <Arrow /></a></li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="shell site-footer">
        <a className="text-link" href="#top">Back to top <span aria-hidden="true">↑</span></a>
      </footer>
    </>
  );
}

function PhotoSection({ id, title, images }: { id: string; title: string; images: PortfolioImage[] }) {
  return (
    <section className={`section photo-section photo-section-${id}`} id={id} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`}>{title}</h2>
      {id === "work" && (
        <picture className="gallery-motion">
          <source media="(prefers-reduced-motion: reduce)" srcSet={`${basePath}/studio/gallery-motion-still.webp`} />
          <Image
            src={`${basePath}/studio/gallery-motion.gif`}
            alt="Ink-black ridges and coral contours shifting around a dark disc"
            width={920}
            height={176}
          />
        </picture>
      )}
      <div className="photo-grid">
        {images.map((image) => (
          <figure key={image.src}>
            <PortfolioPhoto image={image} sizes="(max-width: 740px) 100vw, 58vw" />
          </figure>
        ))}
      </div>
    </section>
  );
}

function PortfolioPhoto({ image, sizes, preload = false }: { image: PortfolioImage; sizes: string; preload?: boolean }) {
  return (
    <Image
      src={`${basePath}${image.src}`}
      alt={image.alt}
      width={image.width ?? 1200}
      height={image.height ?? 800}
      sizes={sizes}
      preload={preload}
    />
  );
}

function Arrow() {
  return <span aria-hidden="true" className="arrow" />;
}
