import taro from './projects/taro'
import pawsteps from './projects/pawsteps'
import genielabs from './projects/genielabs'

// Ordered list — drives both the homepage grid and next/prev navigation.
export const projects = [taro, pawsteps, genielabs]

// Keyed by slug — used by the CaseStudy renderer.
export const projectsBySlug = Object.fromEntries(projects.map((p) => [p.meta.slug, p]))
