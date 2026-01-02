import {
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  Twitch,
  Twitter,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import styles from "./ContactSection.module.css";

export const ContactSection = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    setIsSubmitting(true);

    setTimeout(() => {
      toast({
        title: "Message sent!",
        description: "Thank you for your message. I'll get back to you soon.",
      });
      setIsSubmitting(false);
      e.target.reset();
    }, 1500);
  };

  return (
    <section id="contact" className={styles.contactSection}>
      <div className={styles.container}>
        <h2 className={styles.title}>
          Get In <span className={styles.titleHighlight}>Touch</span>
        </h2>

        <p className={styles.subtitle}>
          Have a project in mind or want to collaborate? Feel free to reach out.
          I'm always open to discussing new opportunities.
        </p>

        <div className={styles.grid}>
          <div className={styles.infoSection}>
            <h3 className={styles.sectionTitle}>Contact Information</h3>

            <div className={styles.contactItems}>
              <div className={styles.contactItem}>
                <div className={styles.iconWrapper}>
                  <Mail className={styles.icon} />
                </div>
                <div className={styles.contactItemContent}>
                  <h4>Email</h4>
                  <a
                    href="mailto:fakhreddine.diab@univ-constantine2.dz"
                    className={styles.contactLink}
                  >
                    fakhreddine.diab@univ-constantine2.dz
                  </a>
                </div>
              </div>

              <div className={styles.contactItem}>
                <div className={styles.iconWrapper}>
                  <Phone className={styles.icon} />
                </div>
                <div className={styles.contactItemContent}>
                  <h4>Phone</h4>
                  <a href="tel:+213699970238" className={styles.contactLink}>
                    +213 699970238
                  </a>
                </div>
              </div>

              <div className={styles.contactItem}>
                <div className={styles.iconWrapper}>
                  <MapPin className={styles.icon} />
                </div>
                <div className={styles.contactItemContent}>
                  <h4>Location</h4>
                  <span className={styles.contactLink}>
                    alimendjli,constantine,Algeria
                  </span>
                </div>
              </div>
            </div>

            <div className={styles.socialSection}>
              <h4 className={styles.socialTitle}>Connect With Me</h4>
              <div className={styles.socialLinks}>
                <a href="#" target="_blank" className={styles.socialLink}>
                  <Linkedin />
                </a>
                <a href="#" target="_blank" className={styles.socialLink}>
                  <Twitter />
                </a>
                <a href="#" target="_blank" className={styles.socialLink}>
                  <Instagram />
                </a>
                <a href="#" target="_blank" className={styles.socialLink}>
                  <Twitch />
                </a>
              </div>
            </div>
          </div>

          <div className={styles.formSection}>
            <h3 className={styles.sectionTitle}>Send a Message</h3>

            <form className={styles.form} onSubmit={handleSubmit}>
              <div className={styles.formGroup}>
                <label htmlFor="name">Your Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className={styles.input}
                  placeholder="Fakhreddine Diab..."
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="email">Your Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className={styles.input}
                  placeholder="fakhreddine.diab@univ-constantine2.dz"
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="message">Your Message</label>
                <textarea
                  id="message"
                  name="message"
                  required
                  className={styles.textarea}
                  placeholder="Hello, I'd like to talk about..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className={styles.submitButton}
              >
                {isSubmitting ? "Sending..." : "Send Message"}
                <Send size={16} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};