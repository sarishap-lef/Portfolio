import { motion } from 'framer-motion'
import ProjectCard from './ProjectCard'
import { projects } from '../content/projects.index'
import './ProjectsSection.css'

export default function ProjectsSection() {
  return (
    <section className="projects section" id="projects">
      <div className="container">
        <motion.div
          className="projects__header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="projects__title">Selected Work</h2>
        </motion.div>

        <div className="projects__grid">
          {projects.map((project, index) => (
            <ProjectCard key={project.meta.slug} {...project.meta} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
