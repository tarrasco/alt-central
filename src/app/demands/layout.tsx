'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AppShell } from '@/components/layout/AppShell'
import { MOCK_DEMANDS } from '@/mocks/demands'
import { usePermissions } from '@/lib/auth/context'
import { can } from '@/lib/permissions/engine'
import { Plus, Activity, Zap, AlertTriangle, CheckCircle2, Kanban, LayoutList } from 'lucide-react'

// ─── Stat Card helper ───────────────────────────────────────────────────────

function StatCard({
  label,
  value,
  icon,
  bgVar,
  colorVar,
}: {
  label: string
  value: number
  icon: React.ReactNode
  bgVar: string
  colorVar: string
}) {
  return (
    <div className="stat-card">
      <div className="stat-card-label">{label}</div>
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
        <div className="stat-card-value">{value}</div>
        <div
          style={{
            width: 32,
            height: 32,
            borderRadius: 8,
            backgroundColor: `var(${bgVar})`,
            color: `var(${colorVar})`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {icon}
        </div>
      </div>
    </div>
  )
}

// ─── Layout ─────────────────────────────────────────────────────────────────

export default function DemandsLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const permissions = usePermissions()
  const canWrite = can(permissions, 'demands', 'write')

  // Stats derivados dos mocks — fonte única de verdade
  const activeCount = MOCK_DEMANDS.filter(
    d => d.status !== 'COMPLETED' && d.status !== 'ARCHIVED'
  ).length
  const inProductionCount = MOCK_DEMANDS.filter(d => d.status === 'IN_PRODUCTION').length
  const delayedCount = MOCK_DEMANDS.filter(
    d => d.isDelayed && d.status !== 'COMPLETED' && d.status !== 'ARCHIVED'
  ).length
  const completedCount = MOCK_DEMANDS.filter(d => d.status === 'COMPLETED').length

  const tabs = [
    { label: 'Lista', href: '/demands', icon: <LayoutList size={14} /> },
    { label: 'Kanban', href: '/demands/kanban', icon: <Kanban size={14} /> },
  ]

  return (
    <AppShell>
      <div className="page-container animate-fade-in" style={{ paddingBottom: 0 }}>

        {/* Header */}
        <div className="section-header" style={{ marginBottom: 24 }}>
          <div>
            <h1
              style={{
                fontSize: 24,
                fontWeight: 700,
                color: 'var(--text-primary)',
                marginBottom: 4,
              }}
            >
              Central de Demandas
            </h1>
            <p style={{ fontSize: 13, color: 'var(--text-tertiary)' }}>
              Gerencie e acompanhe todas as demandas de produção da agência.
            </p>
          </div>
          {canWrite && (
            <button className="btn btn-primary">
              <Plus size={16} />
              Nova Demanda
            </button>
          )}
        </div>

        {/* Stats */}
        <div className="stats-grid" style={{ marginBottom: 20 }}>
          <StatCard
            label="Demandas Ativas"
            value={activeCount}
            icon={<Activity size={16} />}
            bgVar="--status-info-bg"
            colorVar="--status-info-text"
          />
          <StatCard
            label="Em Produção"
            value={inProductionCount}
            icon={<Zap size={16} />}
            bgVar="--status-onboarding-bg"
            colorVar="--status-onboarding-text"
          />
          <StatCard
            label="Atrasadas"
            value={delayedCount}
            icon={<AlertTriangle size={16} />}
            bgVar={delayedCount > 0 ? '--status-danger-bg' : '--surface-overlay'}
            colorVar={delayedCount > 0 ? '--status-danger-text' : '--text-tertiary'}
          />
          <StatCard
            label="Concluídas"
            value={completedCount}
            icon={<CheckCircle2 size={16} />}
            bgVar="--status-active-bg"
            colorVar="--status-active-text"
          />
        </div>

        {/* Sub-nav tabs */}
        <div
          style={{
            display: 'flex',
            borderBottom: '1px solid var(--surface-border)',
            marginBottom: 24,
          }}
        >
          {tabs.map(tab => {
            const isActive =
              tab.href === '/demands'
                ? pathname === '/demands'
                : pathname.startsWith(tab.href)
            return (
              <Link
                key={tab.href}
                href={tab.href}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '12px 20px',
                  fontSize: 13,
                  fontWeight: isActive ? 600 : 500,
                  color: isActive ? 'var(--interactive-primary)' : 'var(--text-secondary)',
                  textDecoration: 'none',
                  borderBottom: `2px solid ${isActive ? 'var(--interactive-primary)' : 'transparent'}`,
                  marginBottom: -1,
                  transition: 'color 120ms, border-color 120ms',
                  whiteSpace: 'nowrap',
                }}
              >
                {tab.icon}
                {tab.label}
              </Link>
            )
          })}
        </div>

        {/* Tab content */}
        <div style={{ paddingBottom: 48 }}>{children}</div>

      </div>
    </AppShell>
  )
}
