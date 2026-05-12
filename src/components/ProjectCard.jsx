import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import './ProjectCard.css'

export default function ProjectCard({ title, description, image, chips, slug, index }) {
  return (
    <motion.article
      className="project-card"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay: index * 0.1 }}
    >
      <Link to={`/project/${slug}`} className="project-card__link" aria-label={`View ${title} case study`}>
        <div className="project-card__image-wrapper">
          <img
            src={image}
            alt={`${title} project preview`}
            className="project-card__image"
            loading="lazy"
          />
        </div>

        <div className="project-card__info">
          <div className="project-card__meta">
            <span className="project-card__index">0{index + 1}</span>
            <div className="project-card__chips">
              {chips.map((chip, i) => (
                <span key={i} className="project-card__chip">{chip}</span>
              ))}
            </div>
          </div>
          <h3 className="project-card__title">{title}</h3>
          <p className="project-card__description">{description}</p>
          <span className="project-card__cta">
            View case study
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </span>
        </div>
      </Link>
    </motion.article>
  )
}
