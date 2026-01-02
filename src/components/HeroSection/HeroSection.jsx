import { ArrowDown } from "lucide-react";
import styles from "./HeroSection.module.css";

export const HeroSection = () => {
  return (
    <section id="hero" className={styles.heroSection}>
      <div className={styles.container}>
        <div className={styles.contentWrapper}>
          
          {/* Photo Profile */}
          <div className={styles.photoWrapper}>
            <div className={styles.photoContainer}>
              {/* Glow Effect */}
              <div className={styles.glowEffect}></div>
              
              {/* Photo Frame */}
              <div className={styles.photoFrame}>
                <img 
                  src="/profile.jpg" 
                  alt="Diab Fakhreddine - Professional Photo"
                  className={styles.profileImage}
                  loading="eager"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    const fallback = document.createElement('div');
                    fallback.style.cssText = 'width: 100%; height: 100%; border-radius: 9999px; background: linear-gradient(to bottom right, #60a5fa, #a855f7, #ec4899); display: flex; align-items: center; justify-content: center;';
                    fallback.innerHTML = `
                      <svg stroke="currentColor" fill="none" stroke-width="2" viewBox="0 0 24 24" 
                           stroke-linecap="round" stroke-linejoin="round" 
                           style="color: white; width: 4rem; height: 4rem;">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                        <circle cx="12" cy="7" r="4"></circle>
                      </svg>
                    `;
                    e.target.parentElement.appendChild(fallback);
                  }}
                />
              </div>
            </div>
          </div>

          {/* Heading */}
          <h1 className={styles.heading}>
            <span className={styles.headingSpan1}>Hi, I'm</span>
            <span className={styles.headingSpan2}> Diab</span>
            <span className={styles.headingSpan3}> Fakhreddine</span>
          </h1>

          {/* Description */}
          <p className={styles.description}>
            I create stellar web experiences with modern technologies.
            Specializing in front-end development, I build interfaces that are
            both beautiful and functional.
          </p>

          {/* CTA Button */}
          <div className={styles.ctaWrapper}>
            <a href="#projects" className={styles.ctaButton}>
              View My Work
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className={styles.scrollIndicator}>
        <span className={styles.scrollText}>Scroll</span>
        <ArrowDown className={styles.scrollIcon} />
      </div>
    </section>
  );
};