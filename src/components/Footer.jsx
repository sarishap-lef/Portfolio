import { motion } from 'framer-motion'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer" id="contact">
      {/* ---- Contact Section ---- */}
      <div className="footer__contact section">
        <div className="container">
          <motion.div
            className="footer__contact-inner"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="footer__title">Thanks for scrolling this far</h2>
            <p className="footer__subtitle">If anything caught your eye, I'd love to hear from you.</p>

            <div className="footer__links">
              <a
                href="https://www.linkedin.com/in/sari-shapira-09b879248/"
                target="_blank"
                rel="noopener noreferrer"
                className="footer__link"
                id="contact-linkedin"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
                LinkedIn
              </a>

              <a
                href="mailto:sarishapira24@gmail.com"
                className="footer__link"
                id="contact-email"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                sarishapira24@gmail.com
              </a>

              <a
                href="tel:+972559191699"
                className="footer__link"
                id="contact-phone"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
                +972-55-9191699
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ---- Bottom Bar ---- */}
      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p className="footer__witty">
            Built with way too much waiting for tokens to recharge.
          </p>
          <p className="footer__copyright">
            © Sari Shapira 2026 · Made with <a href="https://blog.google/technology/google-deepmind/project-mariner-ai-agent-google-chrome/" target="_blank" rel="noopener noreferrer" className="footer__antigravity-link">Google Antigravity</a>
          </p>
        </div>
      </div>
    </footer>
  )
}
