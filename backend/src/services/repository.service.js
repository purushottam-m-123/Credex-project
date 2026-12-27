import crypto from 'node:crypto'
import { supabase, supabaseConfigured } from '../config/supabase.js'
import { demoPricing } from '../data/demoPricing.js'

class MemoryRepository {
  constructor() {
    this.workspaces = new Map()
    this.workloads = new Map()
    this.analyses = new Map()
    this.reports = new Map()
    this.leads = new Map()
  }
  async ensureWorkspace(id) {
    if (supabaseConfigured && supabase) {
      const { error } = await supabase.from('workspaces').upsert({ id }, { onConflict: 'id', ignoreDuplicates: true })
      if (error) throw error
    }
    if (!this.workspaces.has(id)) this.workspaces.set(id, { id, createdAt: new Date().toISOString() })
    return this.workspaces.get(id)
  }
  async listWorkloads(workspaceId, filters = {}) {
    let rows = [...this.workloads.values()].filter((row) => row.workspaceId === workspaceId)
    if (filters.search) rows = rows.filter((row) => `${row.name} ${row.projectName || ''}`.toLowerCase().includes(filters.search.toLowerCase()))
    if (filters.provider) rows = rows.filter((row) => row.provider === filters.provider)
    if (filters.model) rows = rows.filter((row) => row.model === filters.model)
    if (filters.environment) rows = rows.filter((row) => row.environment === filters.environment)
    if (filters.taskType) rows = rows.filter((row) => row.taskType === filters.taskType)
    const sort = filters.sort || 'createdAt'
    rows.sort((a, b) => sort === 'cost' ? (b.monthlyCost || 0) - (a.monthlyCost || 0) : sort === 'requests' ? (b.requests || 0) - (a.requests || 0) : String(b.createdAt).localeCompare(String(a.createdAt)))
    const page = Number(filters.page || 1)
    const limit = Number(filters.limit || 50)
    return { items: rows.slice((page - 1) * limit, page * limit), total: rows.length, page, limit }
  }
  async getWorkload(workspaceId, id) {
    const row = this.workloads.get(id)
    return row?.workspaceId === workspaceId ? row : null
  }
  async createWorkload(workspaceId, payload) {
    const id = crypto.randomUUID()
    const now = new Date().toISOString()
    const row = { ...payload, id, workspaceId, createdAt: now, updatedAt: now }
    this.workloads.set(id, row)
    return row
  }
  async updateWorkload(workspaceId, id, payload) {
    const row = await this.getWorkload(workspaceId, id)
    if (!row) return null
    const updated = { ...row, ...payload, updatedAt: new Date().toISOString() }
    this.workloads.set(id, updated)
    return updated
  }
  async deleteWorkload(workspaceId, id) {
    const row = await this.getWorkload(workspaceId, id)
    if (!row) return false
    this.workloads.delete(id)
    return true
  }
  async getPricing(filters = {}) {
    let rows = [...demoPricing]
    if (filters.provider) rows = rows.filter((row) => row.provider.toLowerCase().includes(filters.provider.toLowerCase()))
    if (filters.search) rows = rows.filter((row) => `${row.displayName} ${row.provider}`.toLowerCase().includes(filters.search.toLowerCase()))
    if (filters.taskType) rows = rows
    return rows
  }
  async saveAnalysis(workspaceId, payload) {
    const id = crypto.randomUUID()
    const row = { ...payload, id, workspaceId, createdAt: new Date().toISOString() }
    this.analyses.set(id, row)
    return row
  }
  async saveReport(workspaceId, payload) {
    const id = crypto.randomUUID()
    const slug = payload.slug || crypto.randomBytes(18).toString('base64url')
    const row = { ...payload, id, slug, workspaceId, createdAt: new Date().toISOString() }
    this.reports.set(slug, row)
    return row
  }
  async listReports(workspaceId) {
    return [...this.reports.values()].filter((row) => row.workspaceId === workspaceId)
  }
  async getPublicReport(slug) {
    const row = this.reports.get(slug)
    if (!row || row.public !== true) return null
    if (row.expiresAt && new Date(row.expiresAt).getTime() <= Date.now()) return null
    return row
  }
  async saveLead(workspaceId, payload) {
    if (supabaseConfigured && supabase) {
      const { data, error } = await supabase.from('leads').upsert({
        workspace_id: workspaceId,
        email: payload.email,
        name: payload.name || null,
        company: payload.company || null,
        role: payload.role || null,
        monthly_spend_band: payload.monthlySpendBand || null,
        report_reference: payload.reportReference || null,
        consent: payload.consent,
        idempotency_key: payload.idempotencyKey || null,
      }, { onConflict: 'workspace_id,idempotency_key', ignoreDuplicates: Boolean(payload.idempotencyKey) }).select('id').maybeSingle()
      if (error) throw error
      if (data) return { id: data.id, workspaceId, ...payload }
    }
    const id = crypto.randomUUID()
    const existing = payload.idempotencyKey ? [...this.leads.values()].find((row) => row.workspaceId === workspaceId && row.idempotencyKey === payload.idempotencyKey) : null
    if (existing) return existing
    const row = { ...payload, id, workspaceId, createdAt: new Date().toISOString() }
    this.leads.set(id, row)
    return row
  }
}

export const memoryRepository = new MemoryRepository()
