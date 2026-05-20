import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import './ProjectCard.css'

export default function ProjectCard({ title, description, image, chips, slug, index, timeline, company }) {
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
          {chips && chips.length > 0 && (
            <div className="project-card__image-chip">{chips[0]}</div>
          )}
          <img
            src={image}
            alt={`${title} project preview`}
            className="project-card__image"
            loading="lazy"
          />
        </div>
        
        <div className="project-card__info">
          <div className="project-card__meta">
            <span className="project-card__icon">📱</span>
            <span className="project-card__timeline">• {timeline}</span>
          </div>
          
          <h3 className="project-card__title">{title}</h3>
          <p className="project-card__description">{description}</p>
          
          <div className="project-card__footer">
            <div className="project-card__footer-col">
              <span className="project-card__footer-label">COMPANY</span>
              <span className="project-card__footer-value">{company}</span>
            </div>
          </div>
        </div>
      </Link>
    </motion.article>
  )
}
