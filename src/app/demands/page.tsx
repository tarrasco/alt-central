'use client'

import { useState, useMemo } from 'react'
import { MOCK_DEMANDS } from '@/mocks/demands'
import { MOCK_CLIENTS } from '@/mocks/clients'
import { MOCK_USERS } from '@/mocks/users'
import {
  DEMAND_STATUS_LABELS,
  DEMAND_STATUS_COLORS,
  DEMAND_AREA_LABELS,
  PRIORITY_LABELS,
  PRIORITY_COLORS,
} from '@/constants'
import type { DemandRequest, DemandStatus, DemandArea, Priority } from '@/types'
import {
  Search,
  AlertTriangle,
  RotateCcw,
  ArrowUpRight,
  Clock,
  ChevronDown,
  ChevronRight,
} from 'lucide-react'
import { format, parseISO, isPast, isToday } from 'date-fns'
import { ptBR } from 'date-fns/locale'

// ─── Helpers ────────────────────────────────────────────────────────────────

function getClient(id: string) {
  return MOCK_CLIENTS.find(c => c.id === id)
}
function getUser(id?: string) {
  if (!id) return undefined
  return MOCK_USERS.find(u => u.id === id)
}
function initials(name: string) {
  return name.split(' ').slice(0, 2).map(n => n[0]).join('').toUpperCase()
}

type Severity = 'danger' | 'warning' | ''
function dateSeverity(dateStr?: string, isDelayed?: boolean): Severity {
  if (!dateStr) return ''
  if (isDelayed) return 'danger'
  const d = parseISO(dateStr)
  if (isPast(d) || isToday(d)) return 'warning'
  return ''
}

// ─── Table Row (shared across views) ────────────────────────────────────────

function DemandRow({ demand }: { demand: DemandRequest }) {
  const client = getClient(demand.clientId)
  const assignee = getUser(demand.assigneeId)
  const statusClass = DEMAND_STATUS_COLORS[demand.status]
  const priorityClass = PRIORITY_COLORS[demand.priority]
  const sev = dateSeverity(demand.dueDate, demand.isDelayed)

  return (
    <tr>
      {/* Demanda */}
      <td style={{ maxWidth: 260 }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
          {demand.isDelayed && (
            <AlertTriangle
              size={13}
              style={{ color: 'var(--status-danger-text)', flexShrink: 0, marginTop: 2 }}
            />
          )}
          <div style={{ minWidth: 0 }}>
            <div
              style={{
                fontSize: 13,
                fontWeight: 600,
                color: 'var(--text-primary)',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {demand.title}
            </div>
            {demand.reworkCount > 0 && (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 3,
                  fontSize: 10,
                  color: 'var(--status-warning-text)',
                  marginTop: 2,
                  fontWeight: 500,
                }}
              >
                <RotateCcw size={10} />
                {demand.reworkCount} retrabalho{demand.reworkCount > 1 ? 's' : ''}
              </div>
            )}
          </div>
        </div>
      </td>

      {/* Área */}
      <td>
        <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
          {DEMAND_AREA_LABELS[demand.area]}
        </span>
      </td>

      {/* Cliente */}
      <td>
        <span
          style={{
            fontSize: 12,
            color: 'var(--text-secondary)',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
            display: 'block',
            maxWidth: 160,
          }}
        >
          {client?.company || client?.name || '—'}
        </span>
      </td>

      {/* Prioridade */}
      <td>
        <span className={`status-badge ${priorityClass}`}>
          {PRIORITY_LABELS[demand.priority]}
        </span>
      </td>

      {/* Responsável */}
      <td>
        {assignee ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div className="avatar avatar-sm">{initials(assignee.name)}</div>
            <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
              {assignee.name.split(' ')[0]}
            </span>
          </div>
        ) : (
          <span style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>—</span>
        )}
      </td>

      {/* Status */}
      <td>
        <span className={`status-badge ${statusClass}`}>
          {DEMAND_STATUS_LABELS[demand.status]}
        </span>
      </td>

      {/* Prazo */}
      <td>
        {demand.dueDate ? (
          <span
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 4,
              fontSize: 12,
              fontWeight: sev ? 600 : 400,
              color:
                sev === 'danger'
                  ? 'var(--status-danger-text)'
                  : sev === 'warning'
                  ? 'var(--status-warning-text)'
                  : 'var(--text-secondary)',
            }}
          >
            {sev && <AlertTriangle size={11} />}
            {format(parseISO(demand.dueDate), 'dd MMM', { locale: ptBR })}
          </span>
        ) : (
          <span style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>—</span>
        )}
      </td>

      {/* Cota */}
      <td>
        {demand.consumesQuota && demand.quotaAmount ? (
          <span style={{ fontSize: 12, color: 'var(--text-secondary)', fontWeight: 500 }}>
            {new Intl.NumberFormat('pt-BR', {
              style: 'currency',
              currency: 'BRL',
              maximumFractionDigits: 0,
            }).format(demand.quotaAmount)}
          </span>
        ) : (
          <span style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>—</span>
        )}
      </td>

      {/* Ações */}
      <td style={{ textAlign: 'right' }}>
        {demand.driveUrl ? (
          <a
            href={demand.driveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost btn-sm"
            style={{ padding: '5px 10px' }}
          >
            Drive
            <ArrowUpRight size={12} style={{ marginLeft: 3 }} />
          </a>
        ) : (
          <button className="btn btn-ghost btn-sm" style={{ padding: '5px 10px' }}>
            Ver
          </button>
        )}
      </td>
    </tr>
  )
}

// ─── Table headers (shared) ──────────────────────────────────────────────────

function TableHead({ hideArea = false }: { hideArea?: boolean }) {
  return (
    <thead>
      <tr>
        <th>Demanda</th>
        {!hideArea && <th>Área</th>}
        {hideArea && <th style={{ display: 'none' }} />}
        <th>Cliente</th>
        <th>Prioridade</th>
        <th>Responsável</th>
        <th>Status</th>
        <th>Prazo</th>
        <th>Cota</th>
        <th style={{ textAlign: 'right' }}>Ações</th>
      </tr>
    </thead>
  )
}

// ─── Group section header ────────────────────────────────────────────────────

function GroupHeader({
  label,
  count,
  delayed,
  isOpen,
  onToggle,
}: {
  label: string
  count: number
  delayed: number
  isOpen: boolean
  onToggle: () => void
}) {
  return (
    <button
      onClick={onToggle}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        width: '100%',
        padding: '10px 16px',
        backgroundColor: 'var(--surface-elevated)',
        border: 'none',
        borderBottom: '1px solid var(--surface-border)',
        cursor: 'pointer',
        textAlign: 'left',
        transition: 'background-color 120ms',
      }}
    >
      {isOpen ? (
        <ChevronDown size={14} style={{ color: 'var(--text-tertiary)', flexShrink: 0 }} />
      ) : (
        <ChevronRight size={14} style={{ color: 'var(--text-tertiary)', flexShrink: 0 }} />
      )}
      <span
        style={{
          fontSize: 11,
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.07em',
          color: 'var(--text-primary)',
        }}
      >
        {label}
      </span>
      <span
        style={{
          fontSize: 11,
          fontWeight: 600,
          color: 'var(--text-tertiary)',
          backgroundColor: 'var(--surface-overlay)',
          borderRadius: 10,
          padding: '1px 7px',
        }}
      >
        {count}
      </span>
      {delayed > 0 && (
        <span
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 4,
            fontSize: 11,
            fontWeight: 600,
            color: 'var(--status-danger-text)',
          }}
        >
          <AlertTriangle size={11} />
          {delayed} atrasada{delayed > 1 ? 's' : ''}
        </span>
      )}
    </button>
  )
}

// ─── View: Todas ─────────────────────────────────────────────────────────────

function ViewAll({ demands }: { demands: DemandRequest[] }) {
  if (demands.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state-title">Nenhuma demanda encontrada</div>
        <div className="empty-state-description">Altere os filtros para ver mais resultados.</div>
      </div>
    )
  }
  return (
    <div className="table-wrapper">
      <table className="alt-table">
        <TableHead />
        <tbody>
          {demands.map(d => (
            <DemandRow key={d.id} demand={d} />
          ))}
        </tbody>
      </table>
    </div>
  )
}

// ─── View: Por Área ──────────────────────────────────────────────────────────

function ViewByArea({ demands }: { demands: DemandRequest[] }) {
  const [openGroups, setOpenGroups] = useState<Set<string>>(() => {
    // Abrir todos os grupos inicialmente
    const areas = [...new Set(demands.map(d => d.area))]
    return new Set(areas)
  })

  const toggle = (area: string) => {
    setOpenGroups(prev => {
      const next = new Set(prev)
      next.has(area) ? next.delete(area) : next.add(area)
      return next
    })
  }

  // Agrupar por área, ordenar por count desc
  const groups = useMemo(() => {
    const map = new Map<DemandArea, DemandRequest[]>()
    demands.forEach(d => {
      const list = map.get(d.area) ?? []
      list.push(d)
      map.set(d.area, list)
    })
    return [...map.entries()].sort((a, b) => b[1].length - a[1].length)
  }, [demands])

  if (groups.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state-title">Nenhuma demanda encontrada</div>
        <div className="empty-state-description">Altere os filtros para ver mais resultados.</div>
      </div>
    )
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {groups.map(([area, list]) => {
        const isOpen = openGroups.has(area)
        const delayed = list.filter(d => d.isDelayed).length
        return (
          <div
            key={area}
            className="card"
            style={{ overflow: 'hidden', padding: 0 }}
          >
            <GroupHeader
              label={DEMAND_AREA_LABELS[area]}
              count={list.length}
              delayed={delayed}
              isOpen={isOpen}
              onToggle={() => toggle(area)}
            />
            {isOpen && (
              <div className="table-wrapper" style={{ border: 'none', borderRadius: 0 }}>
                <table className="alt-table">
                  <TableHead hideArea />
                  <tbody>
                    {list.map(d => (
                      <DemandRow key={d.id} demand={d} />
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}

// ─── View: Por Responsável ────────────────────────────────────────────────────

function ViewByAssignee({ demands }: { demands: DemandRequest[] }) {
  // Agrupar por assigneeId (undefined → "sem responsável")
  const groups = useMemo(() => {
    const map = new Map<string, DemandRequest[]>()
    demands.forEach(d => {
      const key = d.assigneeId ?? '__unassigned__'
      const list = map.get(key) ?? []
      list.push(d)
      map.set(key, list)
    })
    // Ordenar: usuários atribuídos primeiro (por count desc), sem responsável por último
    const entries = [...map.entries()].sort((a, b) => {
      if (a[0] === '__unassigned__') return 1
      if (b[0] === '__unassigned__') return -1
      return b[1].length - a[1].length
    })
    return entries
  }, [demands])

  const [openGroups, setOpenGroups] = useState<Set<string>>(
    () => new Set(groups.map(([key]) => key))
  )

  const toggle = (key: string) => {
    setOpenGroups(prev => {
      const next = new Set(prev)
      next.has(key) ? next.delete(key) : next.add(key)
      return next
    })
  }

  if (groups.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state-title">Nenhuma demanda encontrada</div>
        <div className="empty-state-description">Altere os filtros para ver mais resultados.</div>
      </div>
    )
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {groups.map(([key, list]) => {
        const assignee = key === '__unassigned__' ? undefined : getUser(key)
        const label = assignee ? assignee.name : 'Sem responsável'
        const isOpen = openGroups.has(key)
        const delayed = list.filter(d => d.isDelayed).length

        return (
          <div
            key={key}
            className="card"
            style={{ overflow: 'hidden', padding: 0 }}
          >
            {/* Custom header with avatar */}
            <button
              onClick={() => toggle(key)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                width: '100%',
                padding: '10px 16px',
                backgroundColor: 'var(--surface-elevated)',
                border: 'none',
                borderBottom: '1px solid var(--surface-border)',
                cursor: 'pointer',
                textAlign: 'left',
                transition: 'background-color 120ms',
              }}
            >
              {isOpen ? (
                <ChevronDown size={14} style={{ color: 'var(--text-tertiary)', flexShrink: 0 }} />
              ) : (
                <ChevronRight size={14} style={{ color: 'var(--text-tertiary)', flexShrink: 0 }} />
              )}
              {assignee ? (
                <div className="avatar avatar-sm" style={{ flexShrink: 0 }}>
                  {initials(assignee.name)}
                </div>
              ) : (
                <div
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: '50%',
                    border: '1.5px dashed var(--border-default, var(--surface-border))',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 11,
                    color: 'var(--text-tertiary)',
                    flexShrink: 0,
                  }}
                >
                  ?
                </div>
              )}
              <span
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: 'var(--text-primary)',
                }}
              >
                {label}
              </span>
              {assignee && (
                <span
                  style={{
                    fontSize: 11,
                    color: 'var(--text-tertiary)',
                    fontWeight: 400,
                  }}
                >
                  {/* role label would go here if needed */}
                </span>
              )}
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 600,
                  color: 'var(--text-tertiary)',
                  backgroundColor: 'var(--surface-overlay)',
                  borderRadius: 10,
                  padding: '1px 7px',
                }}
              >
                {list.length}
              </span>
              {delayed > 0 && (
                <span
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 4,
                    fontSize: 11,
                    fontWeight: 600,
                    color: 'var(--status-danger-text)',
                  }}
                >
                  <AlertTriangle size={11} />
                  {delayed} atrasada{delayed > 1 ? 's' : ''}
                </span>
              )}
            </button>

            {isOpen && (
              <div className="table-wrapper" style={{ border: 'none', borderRadius: 0 }}>
                <table className="alt-table">
                  <TableHead />
                  <tbody>
                    {list.map(d => (
                      <DemandRow key={d.id} demand={d} />
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}

// ─── Page ───────────────────────────────────────────────────────────────────

type InnerView = 'all' | 'by-area' | 'by-assignee'

const INNER_TABS: { key: InnerView; label: string }[] = [
  { key: 'all', label: 'Todas' },
  { key: 'by-area', label: 'Por Área' },
  { key: 'by-assignee', label: 'Por Responsável' },
]

export default function DemandsListPage() {
  const [innerView, setInnerView] = useState<InnerView>('all')
  const [search, setSearch] = useState('')
  const [areaFilter, setAreaFilter] = useState<DemandArea | 'ALL'>('ALL')
  const [priorityFilter, setPriorityFilter] = useState<Priority | 'ALL'>('ALL')
  const [statusFilter, setStatusFilter] = useState<DemandStatus | 'ALL'>('ALL')

  const filtered = useMemo(() => {
    return MOCK_DEMANDS.filter(d => {
      const client = getClient(d.clientId)
      const matchSearch =
        !search ||
        d.title.toLowerCase().includes(search.toLowerCase()) ||
        client?.company?.toLowerCase().includes(search.toLowerCase()) ||
        client?.name.toLowerCase().includes(search.toLowerCase())
      const matchArea = areaFilter === 'ALL' || d.area === areaFilter
      const matchPriority = priorityFilter === 'ALL' || d.priority === priorityFilter
      const matchStatus = statusFilter === 'ALL' || d.status === statusFilter
      return matchSearch && matchArea && matchPriority && matchStatus
    })
  }, [search, areaFilter, priorityFilter, statusFilter])

  return (
    <div>
      {/* Inner tab navigation */}
      <div
        style={{
          display: 'flex',
          gap: 4,
          marginBottom: 16,
        }}
      >
        {INNER_TABS.map(tab => (
          <button
            key={tab.key}
            onClick={() => setInnerView(tab.key)}
            className="btn btn-ghost btn-sm"
            style={{
              fontWeight: innerView === tab.key ? 600 : 400,
              color:
                innerView === tab.key
                  ? 'var(--interactive-primary)'
                  : 'var(--text-secondary)',
              backgroundColor:
                innerView === tab.key
                  ? 'var(--interactive-primary-subtle)'
                  : 'transparent',
              borderRadius: 6,
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Filters */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          marginBottom: 16,
          flexWrap: 'wrap',
        }}
      >
        <div style={{ position: 'relative', flex: '1 1 220px', maxWidth: 300 }}>
          <Search
            size={14}
            style={{
              position: 'absolute',
              left: 12,
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--text-tertiary)',
            }}
          />
          <input
            type="text"
            className="input"
            placeholder="Buscar demanda ou cliente..."
            style={{ paddingLeft: 34 }}
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        {innerView !== 'by-area' && (
          <select
            className="input"
            style={{ width: 158 }}
            value={areaFilter}
            onChange={e => setAreaFilter(e.target.value as DemandArea | 'ALL')}
          >
            <option value="ALL">Todas as Áreas</option>
            {(Object.keys(DEMAND_AREA_LABELS) as DemandArea[]).map(area => (
              <option key={area} value={area}>
                {DEMAND_AREA_LABELS[area]}
              </option>
            ))}
          </select>
        )}

        <select
          className="input"
          style={{ width: 148 }}
          value={priorityFilter}
          onChange={e => setPriorityFilter(e.target.value as Priority | 'ALL')}
        >
          <option value="ALL">Toda Prioridade</option>
          <option value="URGENT">Urgente</option>
          <option value="HIGH">Alta</option>
          <option value="MEDIUM">Média</option>
          <option value="LOW">Baixa</option>
        </select>

        <select
          className="input"
          style={{ width: 196 }}
          value={statusFilter}
          onChange={e => setStatusFilter(e.target.value as DemandStatus | 'ALL')}
        >
          <option value="ALL">Todos os Status</option>
          {(Object.keys(DEMAND_STATUS_LABELS) as DemandStatus[]).map(s => (
            <option key={s} value={s}>
              {DEMAND_STATUS_LABELS[s]}
            </option>
          ))}
        </select>

        <div style={{ fontSize: 12, color: 'var(--text-tertiary)', marginLeft: 'auto' }}>
          {filtered.length} demanda{filtered.length !== 1 ? 's' : ''}
        </div>
      </div>

      {/* Content */}
      {innerView === 'all' && <ViewAll demands={filtered} />}
      {innerView === 'by-area' && <ViewByArea demands={filtered} />}
      {innerView === 'by-assignee' && <ViewByAssignee demands={filtered} />}
    </div>
  )
}
