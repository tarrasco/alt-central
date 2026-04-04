'use client'

import { useState, useMemo } from 'react'
import { MOCK_DEMANDS } from '@/mocks/demands'
import { MOCK_CLIENTS } from '@/mocks/clients'
import { MOCK_USERS } from '@/mocks/users'
import {
  DEMAND_AREA_LABELS,
  DEMAND_KANBAN_COLUMNS,
  DEMAND_STATUS_COLORS,
  DEMAND_STATUS_LABELS,
  PRIORITY_LABELS,
  PRIORITY_COLORS,
} from '@/constants'
import type { DemandRequest, DemandArea, Priority } from '@/types'
import {
  Search,
  Clock,
  AlertTriangle,
  RotateCcw,
  Lock,
  ExternalLink,
  DollarSign,
  Archive,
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

function formatCurrency(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0,
  }).format(value)
}

// Cor da borda esquerda por prioridade
const PRIORITY_BORDER: Record<Priority, string> = {
  URGENT: 'var(--status-danger-text)',
  HIGH: 'var(--status-warning-text)',
  MEDIUM: 'var(--status-info-text)',
  LOW: 'var(--status-inactive-text)',
}

// ─── Demand Card ─────────────────────────────────────────────────────────────

function DemandCard({ demand }: { demand: DemandRequest }) {
  const client = getClient(demand.clientId)
  const assignee = getUser(demand.assigneeId)
  const sev = dateSeverity(demand.dueDate, demand.isDelayed)
  const priorityBorder = PRIORITY_BORDER[demand.priority]
  const priorityClass = PRIORITY_COLORS[demand.priority]

  return (
    <div
      className="card"
      style={{
        padding: 0,
        marginBottom: 8,
        borderLeft: `3px solid ${priorityBorder}`,
        overflow: 'hidden',
      }}
    >
      {/* Card body */}
      <div style={{ padding: '12px 14px 10px' }}>
        {/* Title */}
        <div
          style={{
            fontSize: 13,
            fontWeight: 600,
            color: 'var(--text-primary)',
            lineHeight: 1.4,
            marginBottom: 4,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {demand.title}
        </div>

        {/* Description preview */}
        {demand.description && (
          <div
            style={{
              fontSize: 11,
              color: 'var(--text-tertiary)',
              lineHeight: 1.4,
              marginBottom: 10,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {demand.description}
          </div>
        )}

        {/* Pills row */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 5,
            flexWrap: 'wrap',
            marginBottom: 10,
          }}
        >
          <span
            style={{
              fontSize: 10,
              fontWeight: 500,
              padding: '2px 7px',
              borderRadius: 4,
              backgroundColor: 'var(--surface-overlay)',
              color: 'var(--text-secondary)',
              letterSpacing: '0.02em',
            }}
          >
            {DEMAND_AREA_LABELS[demand.area]}
          </span>

          <span
            className={`status-badge ${priorityClass}`}
            style={{ fontSize: 10, padding: '2px 7px' }}
          >
            {PRIORITY_LABELS[demand.priority]}
          </span>

          {demand.reworkCount > 0 && (
            <span
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 3,
                fontSize: 10,
                fontWeight: 600,
                color: 'var(--status-warning-text)',
              }}
            >
              <RotateCcw size={10} />
              {demand.reworkCount}
            </span>
          )}

          {demand.isDelayed && (
            <span
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 3,
                fontSize: 10,
                fontWeight: 600,
                color: 'var(--status-danger-text)',
              }}
            >
              <AlertTriangle size={10} />
              Atrasada
            </span>
          )}
        </div>

        {/* Client row */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 6,
            marginBottom: 8,
          }}
        >
          <span
            style={{
              fontSize: 11,
              color: 'var(--text-secondary)',
              fontWeight: 500,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
              minWidth: 0,
            }}
          >
            {client?.company || client?.name || '—'}
          </span>

          {demand.consumesQuota && demand.quotaAmount ? (
            <span
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 3,
                fontSize: 10,
                fontWeight: 600,
                color: 'var(--text-tertiary)',
                flexShrink: 0,
              }}
            >
              <DollarSign size={10} />
              {formatCurrency(demand.quotaAmount)}
            </span>
          ) : null}
        </div>
      </div>

      {/* Card footer */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '8px 14px',
          borderTop: '1px solid var(--surface-border-subtle)',
          backgroundColor: 'var(--surface-elevated)',
          gap: 6,
        }}
      >
        {/* Assignee */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, minWidth: 0 }}>
          {assignee ? (
            <>
              <div
                className="avatar avatar-sm"
                style={{ width: 20, height: 20, fontSize: 8, flexShrink: 0 }}
                title={assignee.name}
              >
                {initials(assignee.name)}
              </div>
              <span
                style={{
                  fontSize: 11,
                  color: 'var(--text-secondary)',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                {assignee.name.split(' ')[0]}
              </span>
            </>
          ) : (
            <span style={{ fontSize: 11, color: 'var(--text-tertiary)', fontStyle: 'italic' }}>
              Sem responsável
            </span>
          )}
        </div>

        {/* Right side: due date + drive link */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
          {demand.dueDate && (
            <span
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 3,
                fontSize: 10,
                fontWeight: sev ? 600 : 400,
                color:
                  sev === 'danger'
                    ? 'var(--status-danger-text)'
                    : sev === 'warning'
                    ? 'var(--status-warning-text)'
                    : 'var(--text-tertiary)',
              }}
            >
              <Clock size={10} />
              {format(parseISO(demand.dueDate), 'dd/MM', { locale: ptBR })}
            </span>
          )}

          {demand.driveUrl && (
            <a
              href={demand.driveUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="Abrir no Drive"
              style={{
                color: 'var(--text-tertiary)',
                display: 'flex',
                alignItems: 'center',
                transition: 'color 120ms',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLAnchorElement).style.color = 'var(--interactive-primary)'
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLAnchorElement).style.color = 'var(--text-tertiary)'
              }}
            >
              <ExternalLink size={11} />
            </a>
          )}
        </div>
      </div>
    </div>
  )
}

// ─── Kanban Column ────────────────────────────────────────────────────────────

function KanbanColumn({
  color,
  label,
  demands,
}: {
  color: string
  label: string
  demands: DemandRequest[]
}) {
  const delayedCount = demands.filter(d => d.isDelayed).length
  const totalQuota = demands
    .filter(d => d.consumesQuota && d.quotaAmount)
    .reduce((sum, d) => sum + (d.quotaAmount ?? 0), 0)

  return (
    <div className={color} style={{ minWidth: 280, width: 280, flexShrink: 0 }}>
      {/* Column header */}
      <div
        style={{
          padding: '0 0 10px 0',
          marginBottom: 8,
          borderBottom: '2px solid var(--col-accent)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: delayedCount > 0 || totalQuota > 0 ? 6 : 0,
          }}
        >
          <span
            style={{
              fontSize: 10,
              fontWeight: 700,
              color: 'var(--text-primary)',
              textTransform: 'uppercase',
              letterSpacing: '0.07em',
            }}
          >
            {label}
          </span>
          <span
            style={{
              fontSize: 11,
              fontWeight: 700,
              color: 'var(--col-accent)',
              backgroundColor: 'color-mix(in srgb, var(--col-accent) 12%, transparent)',
              borderRadius: 10,
              padding: '1px 8px',
              minWidth: 22,
              textAlign: 'center',
            }}
          >
            {demands.length}
          </span>
        </div>

        {/* Column metadata row */}
        {(delayedCount > 0 || totalQuota > 0) && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              flexWrap: 'wrap',
            }}
          >
            {delayedCount > 0 && (
              <span
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 3,
                  fontSize: 10,
                  fontWeight: 600,
                  color: 'var(--status-danger-text)',
                }}
              >
                <AlertTriangle size={10} />
                {delayedCount} atrasada{delayedCount > 1 ? 's' : ''}
              </span>
            )}
            {totalQuota > 0 && (
              <span
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 3,
                  fontSize: 10,
                  fontWeight: 500,
                  color: 'var(--text-tertiary)',
                }}
              >
                <DollarSign size={10} />
                {formatCurrency(totalQuota)}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Cards */}
      <div style={{ minHeight: 60 }}>
        {demands.length === 0 ? (
          <div
            style={{
              padding: '20px 0',
              textAlign: 'center',
              fontSize: 11,
              color: 'var(--text-tertiary)',
              border: '1px dashed var(--surface-border)',
              borderRadius: 8,
            }}
          >
            Vazio
          </div>
        ) : (
          demands.map(d => <DemandCard key={d.id} demand={d} />)
        )}
      </div>
    </div>
  )
}

// ─── Blocked Section ──────────────────────────────────────────────────────────

function BlockedSection({ demands }: { demands: DemandRequest[] }) {
  const [open, setOpen] = useState(false)

  if (demands.length === 0) return null

  return (
    <div
      style={{ marginTop: 28 }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          marginBottom: open ? 12 : 0,
        }}
      >
        <button
          onClick={() => setOpen(v => !v)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            padding: '8px 14px',
            backgroundColor: 'var(--status-danger-bg)',
            border: '1px solid var(--status-danger-border)',
            borderRadius: 8,
            color: 'var(--status-danger-text)',
            fontSize: 12,
            fontWeight: 600,
            cursor: 'pointer',
            transition: 'background-color 120ms',
          }}
        >
          <Lock size={13} />
          {demands.length} demanda{demands.length > 1 ? 's' : ''} travada{demands.length > 1 ? 's' : ''}
          <span style={{ opacity: 0.7, fontSize: 11, marginLeft: 4 }}>
            {open ? '▲ ocultar' : '▼ mostrar'}
          </span>
        </button>
      </div>

      {open && (
        <div
          style={{
            display: 'flex',
            gap: 12,
            flexWrap: 'wrap',
          }}
        >
          {demands.map(d => (
            <div key={d.id} style={{ width: 280, flexShrink: 0 }}>
              <DemandCard demand={d} />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

// ─── Archived Section ─────────────────────────────────────────────────────────

function ArchivedSection({ demands }: { demands: DemandRequest[] }) {
  const [open, setOpen] = useState(false)

  if (demands.length === 0) return null

  return (
    <div style={{ marginTop: 8 }}>
      <button
        onClick={() => setOpen(v => !v)}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          padding: '8px 14px',
          backgroundColor: 'var(--surface-overlay)',
          border: '1px solid var(--surface-border)',
          borderRadius: 8,
          color: 'var(--text-tertiary)',
          fontSize: 12,
          fontWeight: 500,
          cursor: 'pointer',
          transition: 'background-color 120ms',
        }}
      >
        <Archive size={13} />
        {demands.length} demanda{demands.length > 1 ? 's' : ''} arquivada{demands.length > 1 ? 's' : ''}
        <span style={{ opacity: 0.7, fontSize: 11, marginLeft: 4 }}>
          {open ? '▲ ocultar' : '▼ mostrar'}
        </span>
      </button>

      {open && (
        <div
          style={{
            display: 'flex',
            gap: 12,
            flexWrap: 'wrap',
            marginTop: 12,
          }}
        >
          {demands.map(d => (
            <div key={d.id} style={{ width: 280, flexShrink: 0 }}>
              <DemandCard demand={d} />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

// ─── Page ───────────────────────────────────────────────────────────────────

export default function DemandsKanbanPage() {
  const [search, setSearch] = useState('')
  const [areaFilter, setAreaFilter] = useState<DemandArea | 'ALL'>('ALL')
  const [priorityFilter, setPriorityFilter] = useState<Priority | 'ALL'>('ALL')
  const [assigneeFilter, setAssigneeFilter] = useState<string>('ALL')

  // Todos os assignees com demandas (para o select)
  const assigneeOptions = useMemo(() => {
    const ids = [...new Set(MOCK_DEMANDS.map(d => d.assigneeId).filter(Boolean))]
    return ids.map(id => getUser(id!)).filter(Boolean) as NonNullable<ReturnType<typeof getUser>>[]
  }, [])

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
      const matchAssignee =
        assigneeFilter === 'ALL' ||
        (assigneeFilter === '__unassigned__' ? !d.assigneeId : d.assigneeId === assigneeFilter)
      return matchSearch && matchArea && matchPriority && matchAssignee
    })
  }, [search, areaFilter, priorityFilter, assigneeFilter])

  const kanbanStatuses = new Set(DEMAND_KANBAN_COLUMNS.map(c => c.status))
  const blocked = filtered.filter(d => d.status === 'BLOCKED')
  const archived = filtered.filter(d => d.status === 'ARCHIVED')
  const kanbanDemands = filtered.filter(d => kanbanStatuses.has(d.status))

  return (
    <div>
      {/* Filters */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          marginBottom: 20,
          flexWrap: 'wrap',
        }}
      >
        <div style={{ position: 'relative', flex: '1 1 200px', maxWidth: 280 }}>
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

        <select
          className="input"
          style={{ width: 150 }}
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

        <select
          className="input"
          style={{ width: 144 }}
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
          style={{ width: 172 }}
          value={assigneeFilter}
          onChange={e => setAssigneeFilter(e.target.value)}
        >
          <option value="ALL">Todos os Responsáveis</option>
          <option value="__unassigned__">Sem responsável</option>
          {assigneeOptions.map(u => (
            <option key={u.id} value={u.id}>
              {u.name.split(' ')[0]}
            </option>
          ))}
        </select>

        <div
          style={{
            marginLeft: 'auto',
            fontSize: 12,
            color: 'var(--text-tertiary)',
          }}
        >
          {kanbanDemands.length} demanda{kanbanDemands.length !== 1 ? 's' : ''} no board
          {blocked.length > 0 && ` · ${blocked.length} travada${blocked.length > 1 ? 's' : ''}`}
        </div>
      </div>

      {/* Kanban board */}
      <div
        style={{
          display: 'flex',
          gap: 12,
          overflowX: 'auto',
          paddingBottom: 20,
          alignItems: 'flex-start',
        }}
      >
        {DEMAND_KANBAN_COLUMNS.map(col => (
          <KanbanColumn
            key={col.status}
            color={col.color}
            label={col.label}
            demands={kanbanDemands.filter(d => d.status === col.status)}
          />
        ))}
      </div>

      {/* Blocked & Archived — fora do board, abaixo */}
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 4 }}>
        <BlockedSection demands={blocked} />
        <ArchivedSection demands={archived} />
      </div>
    </div>
  )
}
