import Image from "next/image";

type Project = {
  title: string;
  image: string;
  description: string;
  stack: string[];
  website?: string;
  github?: string;
  note?: string;
};

const projects: Project[] = [
  {
    title: "SiTampan BPJS Payment Website",
    image: "/img/portfolio/web1.png",
    description:
      "A BPJS payment platform for branch transactions, with consumer and sales features. I worked on product development, feature stability, maintenance, and team coordination while learning the Spring framework.",
    stack: ["JSF", "Hibernate", "Spring", "MySQL"],
    website: "https://www.gamelab.id/",
    note: "Project documentation: https://www.instagram.com/sitampan_official",
  },
  {
    title: "MetaCore",
    image: "/img/portfolio/web2.jpg",
    description:
      "A banking core website for financial services, including banking and multifinance features. One deployment served Bank Victoria Syariah.",
    stack: ["ZKoss", "HTML", "CSS", "JavaScript", "Hibernate", "J2EE", "MySQL"],
    website: "https://academy.educa.id/",
  },
  {
    title: "Company Profile - Educa",
    image: "/img/portfolio/compro.png",
    description:
      "A static company profile site focused on presenting company information with a clean, interactive design.",
    stack: ["HTML", "CSS", "JavaScript", "Bootstrap", "jQuery"],
    website: "https://lp.educastudio.com/comprov2",
  },
  {
    title: "Educa Studio",
    image: "/img/portfolio/educastudio.png",
    description:
      "Company portal for Educa Studio brands, channels, and programs, with event, blog, and voucher redemption features.",
    stack: ["PHP", "HTML", "CSS", "JavaScript", "Bootstrap", "jQuery", "Slim", "Medoo", "MySQL"],
    website: "https://www.educastudio.com/",
  },
  {
    title: "Platform Educa Studio",
    image: "/img/portfolio/platform.png",
    description:
      "CMS and API services for Educa Studio applications, used to manage content and downloadable assets and monitor analytics.",
    stack: ["PHP", "HTML", "CSS", "JavaScript", "Bootstrap", "jQuery", "Slim", "Medoo", "MySQL", "Postman"],
    website: "https://platform.educastudio.com/",
  },
  {
    title: "Report Educa Studio",
    image: "/img/portfolio/report.png",
    description:
      "An internal reporting site for attendance, daily reports, and company information.",
    stack: ["PHP", "HTML", "CSS", "JavaScript", "Bootstrap", "jQuery", "MySQL"],
    website: "https://report.educastudio.com/",
  },
  {
    title: "Kapila",
    image: "/img/portfolio/kapila.png",
    description:
      "An online tutoring platform with one-to-one video calls, interactive boards, real-time mini games, scheduling, events, and a blog.",
    stack: ["PHP", "HTML", "CSS", "JavaScript", "Bootstrap", "jQuery", "MySQL", "Laravel", "Socket", "Phaser"],
    website: "https://www.kapila.id/",
  },
  {
    title: "Jadi Programmer",
    image: "/img/portfolio/jadiprogrammer.png",
    description: "My personal WordPress blog for articles, especially programming tutorials.",
    stack: ["PHP", "HTML", "CSS", "JavaScript", "WordPress"],
    website: "https://www.jadiprogrammer.com/",
  },
  {
    title: "NFT Marketplace",
    image: "/img/portfolio/nft-marketplace.png",
    description:
      "A learning project for minting and purchasing NFTs while exploring blockchain development.",
    stack: ["HTML", "CSS", "JavaScript", "Solidity", "Next.js", "Tailwind", "Truffle", "Infura", "Optimism"],
    website: "https://nft-marketplace-one-silk.vercel.app/",
    github: "https://github.com/isonnymichael/nft-marketplace",
  },
  {
    title: "Polyzard",
    image: "/img/portfolio/polyzard.png",
    description:
      "An idle game learning project with a Polygon token, leaderboard, and Firebase data storage.",
    stack: ["C#", "Solidity", "Unity", "Thirdweb", "Remix", "Polygon", "Firebase"],
    website: "https://polyzard-build.vercel.app/",
    github: "https://github.com/isonnymichael/polyzard-build",
  },
  {
    title: "SButtons",
    image: "/img/portfolio/sbuttons.png",
    description:
      "An open-source button library built with Less CSS. I contributed to the project and helped maintain it.",
    stack: ["HTML", "CSS", "JavaScript", "Less"],
    website: "https://sbuttons.netlify.app/",
    github: "https://github.com/sButtons/sbuttons",
  },
  {
    title: "Blue Band Apps",
    image: "/img/portfolio/blueband.png",
    description:
      "An Android app with recipes, menus, and a points-based rewards exchange. My work focused on the mobile frontend.",
    stack: ["Kotlin", "Android Studio"],
    website: "https://play.google.com/store/apps/details?id=app.bluebandkitchenmaster.com&hl=en_ZA/",
  },
  {
    title: "Allstars Apps",
    image: "/img/portfolio/allstars.png",
    description:
      "An Android influencer marketplace app where users can buy or sell influencer services. My work focused on the mobile frontend.",
    stack: ["JavaScript", "React Native", "Android Studio"],
    website: "https://play.google.com/store/apps/details?id=id.allstars.member&hl=en_ZA",
  },
  {
    title: "Logic Games for Kids - Marbel Games",
    image: "/img/portfolio/petualanganlogika.png",
    description:
      "A puzzle game with complex logic, built with C++ and Cocos2d-x. I also worked on several other Marbel games.",
    stack: ["C++", "Cocos2d-x", "Android Studio"],
    website: "https://play.google.com/store/apps/details?id=com.educastudio.marbellogicadventures&hl=en_ZA",
  },
  {
    title: "Marbel Fauna 4D - Flashcard",
    image: "/img/portfolio/marbel4d.png",
    description:
      "An augmented-reality fauna app that scans flashcards and displays a matching 3D model.",
    stack: ["C#", "Unity", "EasyAR", "Android Studio"],
    website: "https://play.google.com/store/apps/details?id=com.educastudio.marbelfauna4d&hl=en_ZA",
  },
];

export default function Home() {
  return (
    <main>
      <nav className="nav" aria-label="Main navigation">
        <a className="brand" href="#top" aria-label="Alfian Rahman home">
          AR<span>.</span>
        </a>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section className="hero" id="top">
        <p className="eyebrow">Backend Developer</p>
        <h1>
          Hello, I’m Alfian Rahman. <em>I build websites, apps, and games.</em>
        </h1>
        <p className="hero-copy">
          I enjoy learning new things and have worked on a variety of websites,
          applications, and games since 2019.
        </p>
        <div className="actions">
          <a className="button primary" href="#projects">View my projects</a>
          <a className="button" href="mailto:inbox.alfian@gmail.com">Get in touch</a>
        </div>
        <div className="signal-grid" aria-label="Experience areas">
          <span>BACKEND DEVELOPMENT</span>
          <span>WEB &amp; MOBILE APPS</span>
          <span>GAMES &amp; LEARNING PROJECTS</span>
        </div>
      </section>

      <section className="section about" id="about">
        <div className="section-heading">
          <p className="eyebrow">About me</p>
          <h2>Curious by nature, practical in the work.</h2>
          <p>
            I’m Alfian Rahman, a backend developer who enjoys learning new
            technologies through real projects. My experience includes web
            platforms, APIs, mobile applications, and games.
          </p>
          <a
            className="button"
            href="https://www.dropbox.com/scl/fi/muwny3r23mdxf3xwjzger/CV-Alfian-Rahman-2025V08.pdf?rlkey=hl0kf6ceaqcdy4q4bmnme7zz8&st=lpf032dy&dl=0"
            target="_blank"
            rel="noreferrer"
          >
            Download CV
          </a>
        </div>
        <div className="about-image">
          <Image src="/img/about-us.png" alt="About Alfian Rahman" width={560} height={560} unoptimized />
        </div>
      </section>

      <section className="section" id="projects">
        <div className="section-heading">
          <p className="eyebrow">Selected work</p>
          <h2>Projects I’ve worked on.</h2>
          <p>These project details and links are carried over from my previous portfolio.</p>
        </div>
        <div className="cards project-grid">
          {projects.map((project, index) => (
            <article className="card project-card" key={project.title}>
              <Image
                className="project-image"
                src={project.image}
                alt={project.title}
                width={600}
                height={400}
                unoptimized
              />
              <span className="card-number">{String(index + 1).padStart(2, "0")}</span>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="tags">
                {project.stack.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
              {project.note && <p className="project-note">{project.note}</p>}
              <div className="project-links">
                {project.website && <a href={project.website} target="_blank" rel="noreferrer">Website ↗</a>}
                {project.github && <a href={project.github} target="_blank" rel="noreferrer">GitHub ↗</a>}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="contact" id="contact">
        <p className="eyebrow">Contact</p>
        <h2>Let’s talk about your next project.</h2>
        <div className="contact-links">
          <a className="button primary" href="mailto:inbox.alfian@gmail.com">Email me</a>
          <a className="button" href="https://github.com/alfianrahmn" target="_blank" rel="noreferrer">GitHub ↗</a>
          <a className="button" href="https://www.linkedin.com/in/alfian-rahman/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
        </div>
      </section>

      <footer>
        <span>© {new Date().getFullYear()} Alfian Rahman</span>
        <span>Next.js · GitHub Pages</span>
      </footer>
    </main>
  );
}
