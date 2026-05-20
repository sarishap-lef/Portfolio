import { useLayoutEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { projects, projectsBySlug } from '../content/projects.index'
import './CaseStudy.css'

const fadeUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.6 },
}

function Paragraph({ p }) {
  if (typeof p === 'string') return <p>{p}</p>
  return <p className={p.emphasis ? 'case__emphasis' : undefined}>{p.text}</p>
}

function PersonaCard({ label, name, field, quote, pains }) {
  return (
    <div className="case__persona">
      <span className="case__persona-label">{label}</span>
      <h3 className="case__persona-name">{name}</h3>
      <p className="case__persona-field">{field}</p>
      <div className="case__persona-divider" />
      <p className="case__persona-quote">{quote}</p>
      <div className="case__persona-divider" />
      <ul className="case__persona-pains">
        {pains.map((pain, i) => (
          <li key={i}>{pain}</li>
        ))}
      </ul>
    </div>
  )
}

function Block({ block }) {
  switch (block.type) {
    case 'paragraphs':
      return (
        <motion.div className="case__body" {...fadeUp}>
          {block.content.map((p, i) => (
            <Paragraph key={i} p={p} />
          ))}
        </motion.div>
      )

    case 'callout':
      return (
        <motion.blockquote className="case__callout" {...fadeUp}>
          {block.content}
        </motion.blockquote>
      )

    case 'student-types':
      return (
        <motion.div className="case__student-types" {...fadeUp}>
          {block.items.map((s, i) => (
            <div key={i} className="case__student-type">
              <div className="case__student-icon">{s.icon}</div>
              <p>{s.text}</p>
            </div>
          ))}
        </motion.div>
      )

    case 'personas':
      return (
        <motion.div className="case__personas" {...fadeUp}>
          {block.items.map((p, i) => (
            <PersonaCard key={i} {...p} />
          ))}
        </motion.div>
      )

    case 'concept':
      return (
        <motion.div className="case__body" {...fadeUp}>
          <h3 className="case__concept-name">{block.name}</h3>
          <p className="case__concept-desc">{block.desc}</p>
        </motion.div>
      )

    case 'bordered-card':
      return (
        <motion.div className="case__bordered-card" {...fadeUp}>
          <h3 className="case__card-title">{block.title}</h3>
          {block.content.map((item, i) => (
            <p key={i} className={item.flow ? 'case__flow' : undefined}>
              {item.text}
            </p>
          ))}
        </motion.div>
      )

    default:
      return null
  }
}

function CaseSection({ section }) {
  const wrapperClass = `container${section.centered !== false ? ' case__content' : ''}`

  return (
    <section className="case__section">
      <div className={wrapperClass}>
        {section.title && (
          <motion.div {...fadeUp}>
            <h2 className="case__section-title">{section.title}</h2>
            {section.subtitle && (
              <p className="case__section-subtitle">{section.subtitle}</p>
            )}
          </motion.div>
        )}
        {section.blocks.map((block, i) => (
          <Block key={i} block={block} />
        ))}
      </div>
    </section>
  )
}

const BackArrow = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="19" y1="12" x2="5" y2="12" />
    <polyline points="12 19 5 12 12 5" />
  </svg>
)

const ForwardArrow = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
)

export default function CaseStudy() {
  const { slug } = useParams()
  const data = projectsBySlug[slug]

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [slug])

  if (!data) {
    return (
      <main className="case">
        <div className="container" style={{ paddingTop: '120px' }}>
          <Link to="/" className="case__nav-link">
            <BackArrow /> Back to home
          </Link>
          <h1 style={{ marginTop: '32px' }}>Project not found</h1>
        </div>
      </main>
    )
  }

  const { meta, sections = [] } = data

  const allSlugs = projects.map((p) => p.meta.slug)
  const currentIdx = allSlugs.indexOf(slug)
  const nextProject = currentIdx >= 0 && currentIdx < projects.length - 1 ? projects[currentIdx + 1] : null

  return (
    <main className="case">
      {/* Sticky close button */}
      <Link to="/" className="case__close" aria-label="Close and return home">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </Link>

      {/* Hero */}
      <section className="case__hero">
        <div className="container">
          <motion.h1
            className="case__title"
            {...fadeUp}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            {meta.title}
          </motion.h1>

          <motion.p
            className="case__subtitle"
            {...fadeUp}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {meta.subtitle}
          </motion.p>

          {meta.image && (
            <motion.div
              className="case__hero-image"
              {...fadeUp}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <img src={meta.image} alt={`${meta.title} product interface`} />
            </motion.div>
          )}

          {/* Metadata bar */}
          <motion.div className="case__meta-bar" {...fadeUp}>
            <div className="case__meta-grid">
              {meta.productType && (
                <div className="case__meta-item">
                  <span className="case__meta-label">Product</span>
                  <span className="case__meta-value">{meta.productType}</span>
                </div>
              )}
              <div className="case__meta-item">
                <span className="case__meta-label">Company</span>
                <span className="case__meta-value">{meta.company}</span>
              </div>
              <div className="case__meta-item">
                <span className="case__meta-label">My Role</span>
                <span className="case__meta-value">{meta.role}</span>
              </div>
              {meta.skills && (
                <div className="case__meta-item">
                  <span className="case__meta-label">Skills</span>
                  <span className="case__meta-value">{meta.skills}</span>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Sections — or coming-soon placeholder */}
      {sections.length === 0 ? (
        <section className="case__section">
          <div className="container case__content">
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '1.1rem' }}>
              Case study coming soon.
            </p>
          </div>
        </section>
      ) : (
        sections.map((section, i) => <CaseSection key={i} section={section} />)
      )}

      {/* Bottom navigation */}
      <section className="case__section case__bottom-nav">
        <div className="container">
          <motion.div className="case__nav-links" {...fadeUp}>
            <Link to="/" className="case__nav-link">
              <BackArrow /> Back to home
            </Link>
            {nextProject && (
              <Link to={`/project/${nextProject.meta.slug}`} className="case__nav-link">
                Next: {nextProject.meta.title} <ForwardArrow />
              </Link>
            )}
          </motion.div>
        </div>
      </section>
    </main>
  )
}
