import { motion } from 'framer-motion'
import ProjectCard from './ProjectCard'
import './ProjectsSection.css'

import taroImg from '../assets/taro.png'
import pawstepsImg from '../assets/pawsteps.png'
import genielabsImg from '../assets/genielabs.png'

const projects = [
  {
    title: 'Taro',
    description: 'Turning learning behaviors into actionable feedback using AI video analysis.',
    chips: ['B2C', 'EdTech', 'Web', 'AI'],
    timeline: '6 Weeks',
    company: 'Mindcet',
    image: taroImg,
    slug: 'taro',
  },
  {
    title: 'Pawsteps',
    description: 'Easing the early steps of the pet adoption journey.',
    chips: ['B2C', 'NonProfit', 'Mobile'],
    timeline: '8 Weeks',
    company: 'Max Impact',
    image: pawstepsImg,
    slug: 'pawsteps',
  },
  {
    title: 'GenieLabs',
    description: 'A solution for moderating user\'s created content.',
    chips: ['B2B', 'Admin System', 'Web', 'AI'],
    timeline: '4 Weeks',
    company: 'GenieLabs',
    image: genielabsImg,
    slug: 'genielabs',
  },
]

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
            <ProjectCard key={project.slug} {...project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
