// Shapes for the Fleet MCP examples shown on Platform, Solutions and Industries pages.
// Each language file in data/<locale>/mcp.ts fills these in.

export type McpDueDay = 'thu' | 'fri' | 'sat'

/** Laptop and phone: which assets to repair and which to replace. */
export type McpRepairExample = {
  kind: 'repair'
  title: string
  question: string
  source: string
  answer: string
  rows: { name: string; site: string; count: number; cost: string; replace: boolean }[]
  phone: {
    question: string
    source: string
    repairs: string
    quote: string
    progress: number
    reason: string
  }
}

/** One card with four figures; the last one is the answer. */
export type McpKpiExample = {
  kind: 'kpi'
  title: string
  question: string
  source: string
  answer: string
  stats: { label: string; value: string; note: string }[]
}

/** A table of what is due before the weekend and what happens if it slips. */
export type McpDueExample = {
  kind: 'due'
  title: string
  question: string
  source: string
  answer: string
  rows: { site: string; item: string; due: McpDueDay; impact: string }[]
}

export type McpExample = McpRepairExample | McpKpiExample | McpDueExample

export type McpPageId =
  | 'overview'
  | 'webAndMobile'
  | 'integrations'
  | 'runnerAi'
  | 'fleetMail'
  | 'workflowBuilder'
  | 'preventiveMaintenance'
  | 'reactiveMaintenance'
  | 'analyticsReporting'
  | 'assetManagement'
  | 'documentManagement'
  | 'auditTracking'
  | 'cafm'
  | 'pms'
  | 'workOrders'
  | 'fieldService'
  | 'tenants'
  | 'facilityManagement'
  | 'retail'
  | 'hospitality'
  | 'healthcareEducation'
  | 'logistics'
  | 'hvacLifts'
  | 'dataCenters'
  | 'mep'
  | 'offices'
  | 'industrial'

export type McpLabels = {
  eyebrow: string
  description: string
  connected: string
  repair: {
    nav: string[]
    columns: string[]
    replace: string
    repair: string
    phoneRepairs: string
    phoneQuote: string
    /** {percent} is replaced with the phone's progress figure. */
    progressNote: string
    recommendation: string
  }
  due: {
    columns: string[]
    days: Record<McpDueDay, string>
  }
}

export type McpContent = {
  labels: McpLabels
  pages: Record<McpPageId, McpExample[]>
}
