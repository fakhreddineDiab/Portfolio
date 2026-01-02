import { Briefcase, Code, User } from "lucide-react";
import styles from "./AboutSection.module.css";

export const AboutSection = () => {
  return (
    <section id="about" className={styles.aboutSection}>
      <div className={styles.container}>
        <h2 className={styles.title}>
          About <span className={styles.titleHighlight}>Me</span>
        </h2>

        <div className={styles.grid}>
          <div className={styles.textContent}>
            <h3 className={styles.subtitle}>
              Passionate Web Developer & Tech Creator
            </h3>

            <p className={styles.paragraph}>
              With over 5 years of experience in web development, I specialize
              in creating responsive, accessible, and performant web
              applications using modern technologies.
            </p>

            <p className={styles.paragraph}>
              I'm passionate about creating elegant solutions to complex
              problems, and I'm constantly learning new technologies and
              techniques to stay at the forefront of the ever-evolving web
              landscape.
            </p>

            <div className={styles.buttonsWrapper}>
              <a href="#contact" className={styles.primaryButton}>
                Get In Touch
              </a>

              <a href="" className={styles.secondaryButton}>
                Download CV
              </a>
            </div>
          </div>

          <div className={styles.cardsGrid}>
            <div className={styles.card}>
              <div className={styles.cardContent}>
                <div className={styles.iconWrapper}>
                  <Code className={styles.icon} />
                </div>
                <div className={styles.cardText}>
                  <h4 className={styles.cardTitle}>Web Development</h4>
                  <p className={styles.cardDescription}>
                    Creating responsive websites and web applications with
                    modern frameworks.
                  </p>
                </div>
              </div>
            </div>

            <div className={styles.card}>
              <div className={styles.cardContent}>
                <div className={styles.iconWrapper}>
                  <User className={styles.icon} />
                </div>
                <div className={styles.cardText}>
                  <h4 className={styles.cardTitle}>UI/UX Design</h4>
                  <p className={styles.cardDescription}>
                    Designing intuitive user interfaces and seamless user
                    experiences.
                  </p>
                </div>
              </div>
            </div>

            <div className={styles.card}>
              <div className={styles.cardContent}>
                <div className={styles.iconWrapper}>
                  <Briefcase className={styles.icon} />
                </div>

                <div className={styles.cardText}>
                  <h4 className={styles.cardTitle}>Project Management</h4>
                  <p className={styles.cardDescription}>
                    Leading projects from conception to completion with agile
                    methodologies.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};