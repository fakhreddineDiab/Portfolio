import { ArrowRight, ExternalLink, Github } from "lucide-react";
import styles from "./ProjectsSection.module.css";

const projects = [
  {
    id: 1,
    title: "Kanban Board ",
    description: "A beautiful Kanban board app using React and Tailwind.",
    image: "/Projects/project1.png",
    tags: ["React", "TailwindCSS", "Jest"],
    demoUrl: "#",
    githubUrl: "#",
  },
  {
    id: 2,
    title: "Gestion PFE Application Web",
    description:
      "Web platform that connects teachers and students to manage and allocate Master’s thesis projects.",
    image: "/Projects/project2.png",
    tags: ["TypeScript", "D3.js", "Next.js"],
    demoUrl: "#",
    githubUrl: "#",
  },
  {
    id: 3,
    title: "E-commerce application",
    description:
      "Full-featured e-commerce Application with user authentication and payment processing.",
    image: "/projects/project3.png",
    tags: ["React", "Node.js", "Stripe"],
    demoUrl: "#",
    githubUrl: "#",
  },
];

export const ProjectsSection = () => {
  return (
    <section id="projects" className={styles.projectsSection}>
      <div className={styles.container}>
        <h2 className={styles.title}>
          Featured <span className={styles.titleHighlight}>Projects</span>
        </h2>

        <p className={styles.description}>
          Here are some of my recent projects. Each project was carefully
          crafted with attention to detail, performance, and user experience.
        </p>

        <div className={styles.projectsGrid}>
          {projects.map((project, key) => (
            <div key={key} className={styles.projectCard}>
              <div className={styles.imageWrapper}>
                <img
                  src={project.image}
                  alt={project.title}
                  className={styles.projectImage}
                />
              </div>

              <div className={styles.cardContent}>
                <div className={styles.tagsWrapper}>
                  {project.tags.map((tag, idx) => (
                    <span key={idx} className={styles.tag}>
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className={styles.projectTitle}>{project.title}</h3>
                <p className={styles.projectDescription}>
                  {project.description}
                </p>
                <div className={styles.linksWrapper}>
                  <div className={styles.links}>
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.link}
                    >
                      <ExternalLink size={20} />
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.link}
                    >
                      <Github size={20} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.githubButton}>
          <a
            className={styles.githubLink}
            target="_blank"
            rel="noopener noreferrer"
            href="https://github.com/fakhreddineDiab"
          >
            Check My Github <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};