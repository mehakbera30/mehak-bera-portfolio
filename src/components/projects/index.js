import * as BranchForge from './BranchForge.jsx'
import * as WithUSync from './WithUSync.jsx'
import * as DevIncident from './DevIncident.jsx'
import * as FlowStudio from './FlowStudio.jsx'
import * as CodeRound from './CodeRound.jsx'
import * as AidNexus from './AidNexus.jsx'

// Add a project import above and include it in this list in display order.
const studies = [WithUSync, DevIncident, FlowStudio, BranchForge, CodeRound, AidNexus]
export const PROJECTS = studies.map(study => study.project)
export const PROJECT_COMPONENTS = new Map(
  studies.map(study => [study.project.slug, study.default])
)
