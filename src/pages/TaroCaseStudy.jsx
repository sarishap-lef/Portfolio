import { useLayoutEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import taroHeroImg from '../assets/taro.png'
import './TaroCaseStudy.css'

const fadeUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.6 },
}

export default function TaroCaseStudy() {
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  return (
    <main className="case">
      {/* ===== CLOSE BUTTON (sticky) ===== */}
      <Link to="/" className="case__close" aria-label="Close and return home">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </Link>

      {/* ===== HERO ===== */}
      <section className="case__hero">
        <div className="container">

          <motion.h1 className="case__title" {...fadeUp} transition={{ duration: 0.7, delay: 0.1 }}>
            Taro
          </motion.h1>

          <motion.p className="case__subtitle" {...fadeUp} transition={{ duration: 0.7, delay: 0.2 }}>
            Leveraging AI video analysis to help students understand their own learning
          </motion.p>

          <motion.div className="case__hero-image" {...fadeUp} transition={{ duration: 0.8, delay: 0.3 }}>
            <img src={taroHeroImg} alt="Taro product interface showing session feedback" />
          </motion.div>

          {/* ===== METADATA BAR ===== */}
          <motion.div className="case__meta-bar" {...fadeUp}>
            <div className="case__meta-grid">
              <div className="case__meta-item">
                <span className="case__meta-label">Product</span>
                <span className="case__meta-value">B2C · AI-Based · EdTech</span>
              </div>
              <div className="case__meta-item">
                <span className="case__meta-label">Company</span>
                <span className="case__meta-value">Mindcet MVP Studio</span>
              </div>
              <div className="case__meta-item">
                <span className="case__meta-label">My Role</span>
                <span className="case__meta-value">End-to End</span>
              </div>
              <div className="case__meta-item">
                <span className="case__meta-label">Skills</span>
                <span className="case__meta-value">Research, Product Design, Stakeholders presentations</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===== THE BRIEF ===== */}
      <section className="case__section">
        <div className="container case__content">
          <motion.div {...fadeUp}>
            <h2 className="case__section-title">The Brief</h2>
            <p className="case__section-subtitle">Is there something here?</p>
          </motion.div>

          <motion.div className="case__body" {...fadeUp}>
            <p>
              My project at Mindcet's MVP Studio began differently from most design briefs.
              Rather than handing me a problem to solve, they handed me a technological capability and asked:
            </p>
            <p className="case__emphasis">Is there something real here?</p>
            <p>
              The brief was: explore how video AI analysis could create genuine value in
              the world of independent learning.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ===== FROM ASSUMPTION TO EVIDENCE ===== */}
      <section className="case__section">
        <div className="container case__content">
          <motion.h2 className="case__section-title" {...fadeUp}>
            From Assumption to Evidence
          </motion.h2>

          <motion.div className="case__body" {...fadeUp}>
            <p>
              Independent learning is a real pain — but not a well-defined one.
              There's no single moment of failure, just a persistent sense of uncertainty.
              Through interviews and a survey with 54 respondents, a recurring pattern
              emerged across learners: <em>they couldn't see their own process clearly.</em>
            </p>
            <p>I distilled this into one focused problem:</p>
          </motion.div>

          <motion.blockquote className="case__callout" {...fadeUp}>
            A lack of visibility into the learning process itself and the blind spots that come with it.
          </motion.blockquote>
        </div>
      </section>

      {/* ===== WHO ACTUALLY HAS THIS PROBLEM ===== */}
      <section className="case__section">
        <div className="container case__content">
          <motion.h2 className="case__section-title" {...fadeUp}>
            Who Actually Has This Problem
          </motion.h2>

          <motion.div className="case__body" {...fadeUp}>
            <p>At first, we defined 3 types of student:</p>
          </motion.div>

          <motion.div className="case__student-types" {...fadeUp}>
            <div className="case__student-type">
              <div className="case__student-icon">📚</div>
              <p>Puts in a lot of effort, but doesn't see the results</p>
            </div>
            <div className="case__student-type">
              <div className="case__student-icon">🎯</div>
              <p>Wants to succeed, but struggles with focus and motivation</p>
            </div>
            <div className="case__student-type">
              <div className="case__student-icon">💭</div>
              <p>Learns and understands in the moment, but it doesn't stick</p>
            </div>
          </motion.div>

          <motion.div className="case__body" {...fadeUp}>
            <p>
              After additional research, we realized that the learners whose pain video analysis
              could actually address have one thing in common:
            </p>
          </motion.div>

          <motion.blockquote className="case__callout" {...fadeUp}>
            They study intensively, for long hours, in front of a screen.
          </motion.blockquote>

          <motion.div className="case__body" {...fadeUp}>
            <p>
              Within that group, two segments stood out — each with a distinct character
              and a different set of real-world challenges:
            </p>
          </motion.div>
        </div>
      </section>

      {/* ===== PERSONA CARDS ===== */}
      <section className="case__section">
        <div className="container">
          <motion.div className="case__personas" {...fadeUp}>
            <div className="case__persona">
              <span className="case__persona-label">Persona 1</span>
              <h3 className="case__persona-name">The Stuck Problem Solver</h3>
              <p className="case__persona-field">STEM · Exact sciences student</p>
              <div className="case__persona-divider" />
              <p className="case__persona-quote">
                "I've been sitting on this problem for a long time, but I can't tell if I'm actually making progress or just going in circles."
              </p>
              <div className="case__persona-divider" />
              <ul className="case__persona-pains">
                <li>Gets stuck on exercises for a long time without realising it</li>
                <li>Can't tell if their approach is right or when to move on</li>
                <li>A constant low-level sense of uncertainty</li>
              </ul>
            </div>

            <div className="case__persona">
              <span className="case__persona-label">Persona 2</span>
              <h3 className="case__persona-name">The Overloaded Reader</h3>
              <p className="case__persona-field">Humanities · Social sciences student</p>
              <div className="case__persona-divider" />
              <p className="case__persona-quote">
                "I read a lot, but I'm not sure what really stayed with me from the material."
              </p>
              <div className="case__persona-divider" />
              <ul className="case__persona-pains">
                <li>Heavy reading load with no way to verify comprehension</li>
                <li>Finishes chapters without knowing what actually landed</li>
                <li>Learning becomes passive without noticing</li>
              </ul>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===== THE PRODUCT PRINCIPLE ===== */}
      <section className="case__section">
        <div className="container case__content">
          <motion.h2 className="case__section-title" {...fadeUp}>
            The Product Principle
          </motion.h2>

          <motion.div className="case__body" {...fadeUp}>
            <p>With the problem clear, I framed a core product idea:</p>
            <h3 className="case__concept-name">Reflective Mirror</h3>
            <p className="case__concept-desc">
              Surface what the learner can't see about their own behavior, so they can actually improve it.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ===== GROUNDING DECISIONS ===== */}
      <section className="case__section">
        <div className="container case__content">
          <motion.div className="case__bordered-card" {...fadeUp}>
            <h3 className="case__card-title">Grounding Decisions in Learning Science</h3>
            <p>
              I translated principles from Self-Regulated Learning theory and formative feedback
              research into concrete product mechanics:
            </p>
            <p className="case__flow">
              Intent before the session → behavior in real time → data-driven reflection at the end.
            </p>
            <p>
              This shaped what we measure, how we present it, and how the feedback is written.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ===== BOTTOM NAV ===== */}
      <section className="case__section case__bottom-nav">
        <div className="container">
          <motion.div className="case__nav-links" {...fadeUp}>
            <Link to="/" className="case__nav-link">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="19" y1="12" x2="5" y2="12" />
                <polyline points="12 19 5 12 12 5" />
              </svg>
              Back to home
            </Link>
            <Link to="/project/pawsteps" className="case__nav-link">
              Next: Pawsteps
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
