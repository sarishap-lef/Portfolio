import { motion } from 'framer-motion'
import site from '../content/site'
import './Hero.css'

export default function Hero() {
  const [line1, line2] = site.hero.headline

  return (
    <section className="hero" id="hero">
      <div className="container hero__container">
        <motion.div
          className="hero__role"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {site.hero.role}
        </motion.div>

        <motion.h1
          className="hero__headline"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
        >
          {line1}
          <br className="hero__br" />
          {line2}
        </motion.h1>

        <motion.a
          href="#projects"
          className="hero__scroll-indicator"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <div className="mouse">
            <div className="wheel"></div>
          </div>
        </motion.a>
      </div>
    </section>
  )
}
