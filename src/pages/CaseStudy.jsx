import { useParams, Link } from 'react-router-dom'
import './CaseStudy.css'

const projectNames = {
  taro: 'Taro',
  pawsteps: 'Pawsteps',
  genielabs: 'GenieLabs',
}

export default function CaseStudy() {
  const { slug } = useParams()
  const name = projectNames[slug] || slug

  return (
    <main className="casestudy">
      <div className="container casestudy__container">
        <Link to="/" className="casestudy__back">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="19" y1="12" x2="5" y2="12" />
            <polyline points="12 19 5 12 12 5" />
          </svg>
          Back to home
        </Link>
        <h1 className="casestudy__title">{name}</h1>
        <p className="casestudy__coming">Case study coming soon.</p>
      </div>
    </main>
  )
}
