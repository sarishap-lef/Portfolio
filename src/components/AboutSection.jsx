import { motion } from 'framer-motion'
import aboutImg from '../assets/about.jpg'
import site from '../content/site'
import './AboutSection.css'

export default function AboutSection() {
  return (
    <section className="about section" id="about">
      <div className="container about__container">
        <motion.div
          className="about__image-wrapper"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
        >
          <img src={aboutImg} alt="Sari Shapira" className="about__image" />
        </motion.div>

        <motion.div
          className="about__content"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <h2 className="about__title">{site.about.title}</h2>
          {site.about.paragraphs.map((text, i) => (
            <p key={i} className="about__text">
              {text}
            </p>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
