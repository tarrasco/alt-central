'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  Users,
  FileText,
  CheckSquare,
  BarChart2,
  BookOpen,
  Trophy,
  ListTodo,
  FolderOpen,
  Calendar,
  Megaphone,
  Settings,
  ChevronRight,
  AlertTriangle,
  TrendingUp,
  Briefcase,
} from 'lucide-react'
import { useAuth, usePermissions } from '@/lib/auth/context'
import { canViewModule } from '@/lib/permissions/engine'
import { getMockRankingProfileByUserId } from '@/mocks/ranking'
import { clsx } from 'clsx'
import type { ModuleKey } from '@/types'

interface NavSection {
  label?: string
  items: {
    href: string
    label: string
    icon: React.ReactNode
    module?: ModuleKey
    badge?: string | number
  }[]
}

export function Sidebar() {
  const pathname = usePathname()
  const { session, logout } = useAuth()
  const permissions = usePermissions()

  const user = session?.user

  // Cálculo de alertas para badge
  const rankProfile = user ? getMockRankingProfileByUserId(user.id) : null
  const tightropeAlert = rankProfile?.isOnTightrope

  const sections: NavSection[] = [
    {
      items: [
        {
          href: '/',
          label: 'Dashboard',
          icon: <LayoutDashboard size={16} />,
        },
      ],
    },
    {
      label: 'Clientes',
      items: [
        {
          href: '/clients',
          label: 'Gestão de Clientes',
          icon: <Users size={16} />,
          module: 'clients',
        },
        {
          href: '/contracts',
          label: 'Contratos',
          icon: <FileText size={16} />,
          module: 'contracts',
        },
        {
          href: '/onboarding',
          label: 'Onboarding',
          icon: <CheckSquare size={16} />,
          module: 'onboarding',
        },
        {
          href: '/retention',
          label: 'Anti-Churn',
          icon: <TrendingUp size={16} />,
          module: 'retention',
        },
      ],
    },
    {
      label: 'Produção',
      items: [
        {
          href: '/demands',
          label: 'Central de Demandas',
          icon: <Briefcase size={16} />,
          module: 'demands',
        },
        {
          href: '/operation',
          label: 'Registro Operacional',
          icon: <BarChart2 size={16} />,
          module: 'operation',
        },
        {
          href: '/tasks',
          label: 'Tarefas Internas',
          icon: <ListTodo size={16} />,
          module: 'tasks',
        },
      ],
    },
    {
      label: 'Equipe',
      items: [
        {
          href: '/ranking',
          label: 'Ranking',
          icon: <Trophy size={16} />,
          module: 'ranking',
          badge: tightropeAlert ? '⚠️' : undefined,
        },
        {
          href: '/academy',
          label: 'Academy',
          icon: <BookOpen size={16} />,
          module: 'academy',
        },
      ],
    },
    {
      label: 'Interno',
      items: [
        {
          href: '/documents',
          label: 'Documentos',
          icon: <FolderOpen size={16} />,
          module: 'documents',
        },
        {
          href: '/meetings',
          label: 'Reuniões e Agenda',
          icon: <Calendar size={16} />,
          module: 'meetings',
        },
        {
          href: '/announcements',
          label: 'Comunicados',
          icon: <Megaphone size={16} />,
          module: 'announcements',
        },
      ],
    },
  ]

  // Admin — apenas para quem tem acesso
  if (canViewModule(permissions, 'admin')) {
    sections.push({
      label: 'Administração',
      items: [
        {
          href: '/admin',
          label: 'Configurações',
          icon: <Settings size={16} />,
          module: 'admin',
        },
      ],
    })
  }

  return (
    <aside
      style={{
        width: 'var(--sidebar-width)',
        backgroundColor: 'var(--sidebar-bg)',
        borderRight: '1px solid var(--sidebar-border)',
        height: '100vh',
        position: 'fixed',
        left: 0,
        top: 0,
        display: 'flex',
        flexDirection: 'column',
        zIndex: 40,
        overflowY: 'auto',
        overflowX: 'hidden',
      }}
    >
      {/* Logo */}
      <div style={{
        padding: '20px 20px 16px',
        borderBottom: '1px solid var(--sidebar-border)',
        flexShrink: 0,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 32,
            height: 32,
            borderRadius: 8,
            background: 'linear-gradient(135deg, var(--brand-600), var(--brand-700))',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 800,
            fontSize: 14,
            color: 'white',
            flexShrink: 0,
          }}>
            A
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--text-primary)', lineHeight: 1 }}>
              Alt Central
            </div>
            <div style={{ fontSize: 10, color: 'var(--text-tertiary)', marginTop: 2 }}>
              Sistema Operacional
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav style={{ flex: 1, padding: '12px 12px 0', overflowY: 'auto' }}>
        {sections.map((section, i) => (
          <div key={i} style={{ marginBottom: 8 }}>
            {section.label && (
              <div style={{
                fontSize: 10,
                fontWeight: 700,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: 'var(--text-disabled)',
                padding: '8px 8px 4px',
              }}>
                {section.label}
              </div>
            )}
            {section.items.map(item => {
              if (item.module && !canViewModule(permissions, item.module)) return null

              const isActive = item.href === '/'
                ? pathname === '/'
                : pathname.startsWith(item.href)

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '7px 8px',
                    borderRadius: 6,
                    marginBottom: 1,
                    fontSize: 13,
                    fontWeight: isActive ? 600 : 400,
                    color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                    backgroundColor: isActive ? 'var(--interactive-primary-subtle)' : 'transparent',
                    textDecoration: 'none',
                    transition: 'all 120ms',
                    position: 'relative',
                  }}
                  className={clsx('sidebar-link', isActive && 'active')}
                  onMouseEnter={e => {
                    if (!isActive) {
                      (e.currentTarget as HTMLAnchorElement).style.backgroundColor = 'var(--surface-hover)'
                      ;(e.currentTarget as HTMLAnchorElement).style.color = 'var(--text-primary)'
                    }
                  }}
                  onMouseLeave={e => {
                    if (!isActive) {
                      (e.currentTarget as HTMLAnchorElement).style.backgroundColor = 'transparent'
                      ;(e.currentTarget as HTMLAnchorElement).style.color = 'var(--text-secondary)'
                    }
                  }}
                >
                  {/* Active indicator */}
                  {isActive && (
                    <span style={{
                      position: 'absolute',
                      left: 0,
                      top: '50%',
                      transform: 'translateY(-50%)',
                      width: 3,
                      height: 16,
                      backgroundColor: 'var(--interactive-primary)',
                      borderRadius: '0 2px 2px 0',
                    }} />
                  )}
                  <span style={{
                    color: isActive ? 'var(--interactive-primary)' : 'inherit',
                    display: 'flex',
                    flexShrink: 0,
                  }}>
                    {item.icon}
                  </span>
                  <span style={{ flex: 1, lineHeight: 1.3 }}>{item.label}</span>
                  {item.badge && (
                    <span style={{
                      fontSize: 10,
                      backgroundColor: 'var(--status-warning-bg)',
                      color: 'var(--status-warning-text)',
                      padding: '1px 5px',
                      borderRadius: 999,
                      fontWeight: 600,
                    }}>
                      {item.badge}
                    </span>
                  )}
                </Link>
              )
            })}
          </div>
        ))}
      </nav>

      {/* User at bottom */}
      {user && (
        <div style={{
          padding: '12px 16px',
          borderTop: '1px solid var(--sidebar-border)',
          flexShrink: 0,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div
              className="avatar avatar-sm"
              style={{ flexShrink: 0 }}
            >
              {user.name.split(' ').map(n => n[0]).slice(0, 2).join('')}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{
                fontSize: 12,
                fontWeight: 600,
                color: 'var(--text-primary)',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}>
                {user.name.split(' ')[0]}
              </div>
              <div style={{
                fontSize: 10,
                color: 'var(--text-tertiary)',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}>
                {user.roleType}
              </div>
            </div>
            {tightropeAlert && (
              <AlertTriangle size={14} style={{ color: 'var(--status-warning-text)', flexShrink: 0 }} />
            )}
          </div>
        </div>
      )}
    </aside>
  )
}
