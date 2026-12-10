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

const skillGroups = [
  {
    category: "Backend engineering",
    skills: ["Java", "Spring Boot", "Python", "Flask (async I/O)", "FastAPI", "Node.js", "Go (foundational)", "REST APIs", "Microservices", "SQL/NoSQL"],
  },
  {
    category: "AI and data",
    skills: ["ML inference integration", "Python ML services", "Model deployment", "Data pipelines", "Event processing", "Real-time prediction"],
  },
  {
    category: "Cloud and DevOps",
    skills: ["AWS ECS", "AWS Fargate", "AWS CloudWatch", "Docker", "Jenkins", "GitLab CI", "Linux", "CI/CD", "Kubernetes (working knowledge)"],
  },
  {
    category: "Frontend and delivery",
    skills: ["React", "Micro-frontends", "Full-stack feature delivery", "API contracts", "Integration testing", "Established UI patterns"],
  },
  {
    category: "Engineering practices",
    skills: ["Multi-tenant systems", "Asynchronous processing", "API integration", "SQL query optimization", "Production support", "Monitoring", "Troubleshooting", "Performance optimization", "Code review", "SDLC"],
  },
];

const experience = [
  {
    company: "Innovez One",
    role: "Senior Java Engineer (Backend & Full-Stack Feature Delivery) / Machine Learning Engineer / Operational Support",
    location: "Singapore",
    period: "May 2023 - Present",
    highlights: [
      "Develop and enhance Java and Spring Boot backend services in MarineM, a microservice-based, multi-tenant platform for automating marine operations at ports.",
      "Deliver scoped full-stack features across React micro-frontends using established UI patterns; collaborate with frontend engineers on requirements, API contracts, integration, and larger frontend work.",
      "Support backend integration of a third-party AIS Hub through Enterprise Integration Services (EIS): retrieve vessel-position data, normalize it into standard events, and publish updates asynchronously to Location Services.",
      "Support the data flow that delivers tenant-specific vessel-location updates to the Traffic application for map-based operational monitoring.",
      "After supporting early model-development work with a data scientist, continued ML deployment, backend integration, and tenant-specific model adjustments to help roll out Python prediction services to additional tenants.",
      "Applied Flask with asynchronous I/O for Python ML service work and used FastAPI for a development-server enhancement.",
      "Enhanced SQL reporting queries and data-access logic for operational users.",
      "Support Dockerized deployments and CI/CD workflows with Jenkins, AWS ECS, AWS Fargate, and AWS CloudWatch.",
      "Monitor and troubleshoot scheduling engines and asynchronous services; maintain Python and Linux automation for operational checks, data adjustments, and system efficiency.",
    ],
  },
  {
    company: "PT Swamedia Informatika",
    role: "JavaScript Developer / Python Developer / Java Developer",
    location: "Bandung, West Java, Indonesia",
    period: "May 2017 - February 2023",
    highlights: [
      "Developed and maintained Java and Spring Boot backend services across enterprise projects throughout the software development lifecycle.",
      "Supported microservice-oriented designs, API gateway and load-balancing considerations, Docker-based deployment, CI/CD, Linux monitoring, and production troubleshooting.",
      "Developed Flask-based Python backend services and REST API integrations, including API documentation, code review, and automation work.",
      "Maintained Node.js backend services for My Digital Learning, optimized SQL queries and API data access, and supported a gradual Node.js-to-Go migration effort.",
      "Built foundational Go knowledge through independent learning and applied it to support the migration effort.",
      "Integrated OpenAI APIs into backend services for the My Digital Learning project as an early AI feature integration.",
    ],
  },
  {
    company: "Niaga Karya Paramitra",
    role: "Java Developer",
    location: "Jakarta, Indonesia",
    period: "March 2016 - December 2016",
    highlights: [
      "Developed and maintained the SiTampan payment application supporting BPJS Ketenagakerjaan payment operations.",
      "Worked with Java, PrimeFaces, MySQL, GlassFish, Tomcat, and JasperReports.",
    ],
  },
  {
    company: "Niaga Prima Paramitra",
    role: "J2EE / Java SE Developer",
    location: "Jakarta and Denpasar, Indonesia",
    period: "April 2015 - March 2016",
    highlights: [
      "Developed Java EE and PrimeFaces web applications, EJB integrations, MySQL persistence, and payment API integrations.",
      "Built Java Swing functionality and API-connected local data handling for the Samsat BPD Bali vehicle-registration kiosk project.",
    ],
  },
];

const education = {
  qualification: "Bachelor of Science in Mathematics and Computer Science",
  institution: "UIN Sunan Gunung Djati Bandung",
  period: "2009 - 2014",
};

const certifications = [
  "EF SET English Certificate - 72/100 (C2 Proficient), May 2025",
  "Somia UX Design - Somia Customer Experience, January 2015",
  "TOEFL Training - UIN Sunan Gunung Djati Bandung, January 2012",
];

const selectedAwards = [
  "First Winner, Data Visualization Competition - UCL, 2021",
  "First Winner, Sound the Alarm V2 Challenge by OZ Minerals - Unearthed, 2021",
  "Third Winner, BRI Data Hackathon, 2021",
  "Finalist, BPJS Kesehatan Visualthon, 2020",
  "Finalist, Pertamina Energy Hackathon 2.0, 2019",
  "First Winner, Asia-Pacific EAGE Geo-Quiz, 2018",
  "Second Winner, GEOSPHERE International Paper Competition, 2017",
];

export default function Home() {
  return (
    <main>
      <nav className="nav" aria-label="Main navigation">
        <a className="brand" href="#top" aria-label="Alfian Rahman home">AR<span>.</span></a>
        <div className="nav-links">
          <a href="#summary">Profile</a>
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
        </div>
      </nav>

      <header className="profile-header" id="top">
        <p className="eyebrow">Backend &amp; AI Platform Engineer</p>
        <h1>Alfian Rahman</h1>
        <p className="profile-headline">Java | Python | ML Integration | Cloud Delivery</p>
        <p className="profile-location">Bandung, West Java, Indonesia | 10+ years of software engineering experience</p>
        <div className="actions">
          <a className="button primary" href="/Alfian-Rahman-Backend-AI-Platform-Engineer-CV.pdf" target="_blank" rel="noreferrer">Download CV (PDF)</a>
          <a className="button" href="mailto:alfian.pesan@gmail.com">Email Alfian</a>
        </div>
        <ul className="contact-list" aria-label="Professional links">
          <li><a href="mailto:alfian.pesan@gmail.com">alfian.pesan@gmail.com</a></li>
          <li><a href="https://www.linkedin.com/in/alfian-rahman/" target="_blank" rel="noreferrer">LinkedIn profile</a></li>
          <li><a href="https://github.com/alfianrahmn" target="_blank" rel="noreferrer">GitHub profile</a></li>
          <li><a href="https://www.hackerrank.com/alfianrahman" target="_blank" rel="noreferrer">HackerRank profile</a></li>
        </ul>
      </header>

      <section className="resume-section" id="summary" aria-labelledby="summary-heading">
        <h2 id="summary-heading">Professional Summary</h2>
        <p>
          Backend and AI platform engineer with 10+ years of software engineering experience building and operating
          enterprise software, REST APIs, background event processing, multi-tenant systems, and production machine-learning
          integrations. Strong hands-on background in Java and Spring Boot and Python, with experience across Node.js, SQL,
          Docker, AWS, Jenkins, CI/CD, monitoring, and production troubleshooting. At Innovez One, I deliver scoped MarineM
          features end-to-end when needed: clarify requirements and API contracts with frontend engineers, implement
          supporting backend services and React micro-frontend changes within established patterns, and follow integration
          through testing and deployment. My work includes near-real-time vessel-location data integration, standard event
          normalization, tenant-aware messaging, live location updates, tenant-specific tide-data processing, and ML-service
          integration.
        </p>
      </section>

      <section className="resume-section" id="skills" aria-labelledby="skills-heading">
        <h2 id="skills-heading">Technical Skills</h2>
        <dl className="skill-list">
          {skillGroups.map((group) => (
            <div className="skill-row" key={group.category}>
              <dt>{group.category}</dt>
              <dd>{group.skills.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="resume-section" id="experience" aria-labelledby="experience-heading">
        <h2 id="experience-heading">Professional Experience</h2>
        <div className="experience-list">
          {experience.map((position) => (
            <article className="experience-entry" key={position.company}>
              <h3>{position.company}</h3>
              <p className="role-title">{position.role}</p>
              <p className="entry-meta">{position.location} | {position.period}</p>
              <ul>
                {position.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="resume-section" id="selected-experience" aria-labelledby="selected-experience-heading">
        <h2 id="selected-experience-heading">Selected Experience</h2>
        <article className="highlight-entry">
          <h3>Near-Real-Time Vessel-Location Data Integration</h3>
          <ul>
            <li>Contributed to integration of a third-party maritime AIS Hub feed through Enterprise Integration Services (EIS).</li>
            <li>Retrieved vessel-position data, normalized it into standard events, and published updates asynchronously to downstream Location Services.</li>
            <li>Supported tenant-specific vessel-location updates for the Traffic application's map-based operational monitoring.</li>
          </ul>
        </article>
        <article className="highlight-entry">
          <h3>AI Service Delivery</h3>
          <ul>
            <li>Supported early model-development work alongside a data scientist, then continued deployment and integration of Python prediction services.</li>
            <li>Adjusted tenant-specific model configurations and supported Docker, Jenkins, AWS ECS/Fargate, monitoring, and production troubleshooting.</li>
          </ul>
        </article>
      </section>

      <section className="resume-section" id="education" aria-labelledby="education-heading">
        <h2 id="education-heading">Education</h2>
        <article className="education-entry">
          <h3>{education.qualification}</h3>
          <p>{education.institution} | {education.period}</p>
        </article>
      </section>

      <section className="resume-section" id="certifications" aria-labelledby="certifications-heading">
        <h2 id="certifications-heading">Certifications and English Proficiency</h2>
        <ul>{certifications.map((item) => <li key={item}>{item}</li>)}</ul>
      </section>

      <section className="resume-section" id="awards" aria-labelledby="awards-heading">
        <h2 id="awards-heading">Selected Awards</h2>
        <ul>{selectedAwards.map((item) => <li key={item}>{item}</li>)}</ul>
      </section>

      <section className="resume-section" id="additional-experience" aria-labelledby="additional-experience-heading">
        <h2 id="additional-experience-heading">Additional Experience and Leadership</h2>
        <ul>
          <li><strong>Private Tutor</strong> | August 2010 - August 2014. Taught STEM subjects to elementary and high-school students in bilingual and Indonesian sessions.</li>
          <li><strong>Head of Entrepreneurship Division, HIMATIKA Sains</strong> | 2012 - 2013. Supported student-association business development, fundraising, and event funding.</li>
          <li><strong>Member, KBRM Volunteer Organization in Medical Matters</strong> | September 2013 - January 2014. Coordinated health-support needs and participated in community charity and medical activities.</li>
        </ul>
      </section>

      <section className="resume-section" id="projects" aria-labelledby="projects-heading">
        <h2 id="projects-heading">Selected Projects</h2>
        <p className="section-intro">Selected project portfolio from earlier roles and personal learning projects.</p>
        <div className="cards project-grid">
          {projects.map((project, index) => (
            <article className="card project-card" key={project.title}>
              <Image className="project-image" src={project.image} alt={project.title} width={600} height={400} unoptimized />
              <span className="card-number">Project {String(index + 1).padStart(2, "0")}</span>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <p className="project-stack"><strong>Technologies:</strong> {project.stack.join(", ")}</p>
              {project.note && <p className="project-note">{project.note}</p>}
              <div className="project-links">
                {project.website && <a href={project.website} target="_blank" rel="noreferrer">Project website</a>}
                {project.github && <a href={project.github} target="_blank" rel="noreferrer">Source code on GitHub</a>}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="resume-section contact" id="contact" aria-labelledby="contact-heading">
        <h2 id="contact-heading">Contact</h2>
        <p>For professional inquiries, use email or connect through LinkedIn.</p>
        <div className="contact-links">
          <a className="button primary" href="mailto:alfian.pesan@gmail.com">Email Alfian</a>
          <a className="button" href="https://www.linkedin.com/in/alfian-rahman/" target="_blank" rel="noreferrer">LinkedIn profile</a>
          <a className="button" href="/Alfian-Rahman-Backend-AI-Platform-Engineer-CV.pdf" target="_blank" rel="noreferrer">Download CV (PDF)</a>
        </div>
      </section>

      <footer>
        <span>© {new Date().getFullYear()} Alfian Rahman</span>
        <span>Backend &amp; AI Platform Engineer | Next.js portfolio</span>
      </footer>
    </main>
  );
}
