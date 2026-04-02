'use client'

import { useSession } from '@/lib/auth/context'
import { AppShell } from '@/components/layout/AppShell'
import {
  MOCK_CLIENTS,
  getMockActiveClients,
  getMockClientsByStatus,
} from '@/mocks/clients'
import { getMockActiveDemands, getMockDelayedDemands } from '@/mocks/demands'
import { getMockRankingLeaderboard } from '@/mocks/ranking'
import { getMockActiveAnnouncements, getMockUpcomingMeetings } from '@/mocks/announcements'
import { getMockContractsByStatus, getMockExpiringContracts } from '@/mocks/contracts'
import { MOCK_USERS } from '@/mocks/users'
import { ROLE_LABELS, CLIENT_STATUS_LABELS, DEMAND_STATUS_LABELS, PRIORITY_LABELS } from '@/constants'
import {
  Users,
  AlertTriangle,
  Clock,
  TrendingDown,
  CheckSquare,
  Briefcase,
  Trophy,
  ArrowRight,
  Pin,
  Calendar,
  Volume2,
  Award,
  Flame,
} from 'lucide-react'
import Link from 'next/link'
import { format, isToday, isTomorrow, parseISO } from 'date-fns'
import { ptBR } from 'date-fns/locale'

function getGreeting(name: string): string {
  const hour = new Date().getHours()
  const firstName = name.split(' ')[0]
  if (hour < 12) return `Bom dia, ${firstName}`
  if (hour < 18) return `Boa tarde, ${firstName}`
  return `Boa noite, ${firstName}`
}

function formatMeetingDate(dateStr: string): string {
  const date = parseISO(dateStr)
  if (isToday(date)) return `Hoje · ${format(date, 'HH:mm')}`
  if (isTomorrow(date)) return `Amanhã · ${format(date, 'HH:mm')}`
  return format(date, "EEE, dd/MM · HH:mm", { locale: ptBR })
}

function getInitials(name: string): string {
  return name.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase()
}

export default function DashboardPage() {
  const { user } = useSession()

  // Dados da operação
  const activeClients = getMockActiveClients()
  const atRiskClients = getMockClientsByStatus('AT_RISK')
  const onboardingClients = getMockClientsByStatus('ONBOARDING')
  const activeDemands = getMockActiveDemands()
  const delayedDemands = getMockDelayedDemands()
  const expiringContracts = getMockExpiringContracts()
  const leaderboard = getMockRankingLeaderboard()
  const announcements = getMockActiveAnnouncements()
  const upcomingMeetings = getMockUpcomingMeetings()

  const currentDate = format(new Date(), "EEEE, dd 'de' MMMM 'de' yyyy", { locale: ptBR })

  const statCards = [
    {
      label: 'Clientes Ativos',
      value: activeClients.length,
      icon: <Users size={18} />,
      color: 'var(--status-active-text)',
      bg: 'var(--status-active-bg)',
      href: '/clients',
      sub: `${atRiskClients.length} em risco`,
      subColor: atRiskClients.length > 0 ? 'var(--status-danger-text)' : 'var(--text-tertiary)',
    },
    {
      label: 'Demandas Atrasadas',
      value: delayedDemands.length,
      icon: <AlertTriangle size={18} />,
      color: delayedDemands.length > 0 ? 'var(--status-danger-text)' : 'var(--status-active-text)',
      bg: delayedDemands.length > 0 ? 'var(--status-danger-bg)' : 'var(--status-active-bg)',
      href: '/demands',
      sub: `${activeDemands.length} ativas no total`,
      subColor: 'var(--text-tertiary)',
    },
    {
      label: 'Onboardings em Andamento',
      value: onboardingClients.length,
      icon: <CheckSquare size={18} />,
      color: 'var(--status-onboarding-text)',
      bg: 'var(--status-onboarding-bg)',
      href: '/onboarding',
      sub: 'Ver todos os processos',
      subColor: 'var(--text-tertiary)',
    },
    {
      label: 'Contratos Vencendo',
      value: expiringContracts.length,
      icon: <Clock size={18} />,
      color: expiringContracts.length > 0 ? 'var(--status-warning-text)' : 'var(--status-active-text)',
      bg: expiringContracts.length > 0 ? 'var(--status-warning-bg)' : 'var(--status-active-bg)',
      href: '/contracts',
      sub: 'Próximos 45 dias',
      subColor: 'var(--text-tertiary)',
    },
    {
      label: 'Clientes em Risco',
      value: atRiskClients.length,
      icon: <TrendingDown size={18} />,
      color: atRiskClients.length > 0 ? 'var(--status-danger-text)' : 'var(--status-active-text)',
      bg: atRiskClients.length > 0 ? 'var(--status-danger-bg)' : 'var(--status-active-bg)',
      href: '/retention',
      sub: 'Ver anti-churn',
      subColor: 'var(--text-tertiary)',
    },
    {
      label: 'Demandas em Produção',
      value: activeDemands.filter(d => d.status === 'IN_PRODUCTION').length,
      icon: <Briefcase size={18} />,
      color: 'var(--status-info-text)',
      bg: 'var(--status-info-bg)',
      href: '/demands',
      sub: 'Ciclo atual',
      subColor: 'var(--text-tertiary)',
    },
  ]

  return (
    <AppShell>
      <div className="page-container animate-fade-in">

        {/* === HEADER === */}
        <div style={{ marginBottom: 32 }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
            <div>
              <h1 style={{
                fontSize: 26,
                fontWeight: 700,
                color: 'var(--text-primary)',
                marginBottom: 4,
                lineHeight: 1.2,
              }}>
                {getGreeting(user.name)} 👋
              </h1>
              <p style={{
                fontSize: 13,
                color: 'var(--text-tertiary)',
                textTransform: 'capitalize',
              }}>
                {currentDate} · {ROLE_LABELS[user.roleType]}
              </p>
            </div>
          </div>
        </div>

        {/* === STAT CARDS === */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 16,
          marginBottom: 32,
        }}>
          {statCards.map((card) => (
            <Link
              key={card.label}
              href={card.href}
              style={{ textDecoration: 'none' }}
            >
              <div className="stat-card" style={{ cursor: 'pointer' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 16 }}>
                  <div style={{
                    width: 38,
                    height: 38,
                    borderRadius: 10,
                    backgroundColor: card.bg,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: card.color,
                  }}>
                    {card.icon}
                  </div>
                  <ArrowRight size={14} style={{ color: 'var(--text-disabled)', marginTop: 4 }} />
                </div>
                <div className="stat-card-value">{card.value}</div>
                <div className="stat-card-label">{card.label}</div>
                <div style={{ fontSize: 11, color: card.subColor, marginTop: 2 }}>{card.sub}</div>
              </div>
            </Link>
          ))}
        </div>

        {/* === GRID PRINCIPAL === */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 24, marginBottom: 24 }}>

          {/* COLUNA PRINCIPAL */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

            {/* Comunicados */}
            <div className="card">
              <div className="card-header" style={{ paddingBottom: 16 }}>
                <div className="section-header" style={{ marginBottom: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Volume2 size={15} style={{ color: 'var(--interactive-primary)' }} />
                    <span className="section-title">Comunicados</span>
                  </div>
                  <Link href="/announcements" style={{ fontSize: 12, color: 'var(--interactive-primary)', textDecoration: 'none' }}>
                    Ver todos
                  </Link>
                </div>
              </div>
              <div style={{ padding: '0 24px 20px' }}>
                {announcements.length === 0 ? (
                  <div className="empty-state" style={{ padding: '24px 0' }}>
                    <div className="empty-state-title">Nenhum comunicado ativo</div>
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {announcements.slice(0, 4).map(ann => {
                      const priorityColors: Record<string, string> = {
                        URGENT: 'var(--status-danger-text)',
                        HIGH: 'var(--status-warning-text)',
                        NORMAL: 'var(--text-tertiary)',
                        LOW: 'var(--text-disabled)',
                      }
                      const author = MOCK_USERS.find(u => u.id === ann.authorId)
                      return (
                        <div
                          key={ann.id}
                          style={{
                            padding: '12px 14px',
                            borderRadius: 8,
                            backgroundColor: ann.isPinned
                              ? 'var(--interactive-primary-subtle)'
                              : 'var(--surface-elevated)',
                            border: `1px solid ${ann.isPinned ? 'var(--interactive-primary-subtle)' : 'var(--surface-border)'}`,
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                            {ann.isPinned && (
                              <Pin size={12} style={{ color: 'var(--interactive-primary)', marginTop: 2, flexShrink: 0 }} />
                            )}
                            <div style={{ flex: 1 }}>
                              <div style={{
                                fontSize: 13,
                                fontWeight: 600,
                                color: 'var(--text-primary)',
                                marginBottom: 4,
                                lineHeight: 1.3,
                              }}>
                                {ann.title}
                              </div>
                              <div style={{
                                fontSize: 12,
                                color: 'var(--text-secondary)',
                                lineHeight: 1.4,
                                marginBottom: 6,
                              }}>
                                {ann.content.length > 120 ? ann.content.slice(0, 120) + '…' : ann.content}
                              </div>
                              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                <span style={{ fontSize: 11, color: priorityColors[ann.priority], fontWeight: 600 }}>
                                  {ann.priority === 'URGENT' ? '🔴 Urgente' :
                                   ann.priority === 'HIGH' ? '🟡 Importante' : ''}
                                </span>
                                <span style={{ fontSize: 11, color: 'var(--text-tertiary)' }}>
                                  por {author?.name.split(' ')[0]} · {format(parseISO(ann.createdAt), 'dd/MM')}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>
            </div>

            {/* Demandas Atrasadas */}
            {delayedDemands.length > 0 && (
              <div className="card">
                <div className="card-header" style={{ paddingBottom: 16 }}>
                  <div className="section-header" style={{ marginBottom: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <AlertTriangle size={15} style={{ color: 'var(--status-danger-text)' }} />
                      <span className="section-title" style={{ color: 'var(--status-danger-text)' }}>
                        Demandas Atrasadas
                      </span>
                      <span style={{
                        fontSize: 11,
                        fontWeight: 700,
                        backgroundColor: 'var(--status-danger-bg)',
                        color: 'var(--status-danger-text)',
                        padding: '1px 6px',
                        borderRadius: 999,
                      }}>
                        {delayedDemands.length}
                      </span>
                    </div>
                    <Link href="/demands" style={{ fontSize: 12, color: 'var(--interactive-primary)', textDecoration: 'none' }}>
                      Ver todas
                    </Link>
                  </div>
                </div>
                <div style={{ padding: '0 24px 20px' }}>
                  <div className="table-wrapper" style={{ borderRadius: 8 }}>
                    <table className="alt-table">
                      <thead>
                        <tr>
                          <th>Demanda</th>
                          <th>Cliente</th>
                          <th>Área</th>
                          <th>Status</th>
                          <th>Prioridade</th>
                        </tr>
                      </thead>
                      <tbody>
                        {delayedDemands.slice(0, 5).map(demand => {
                          const client = MOCK_CLIENTS.find(c => c.id === demand.clientId)
                          return (
                            <tr key={demand.id}>
                              <td>
                                <div style={{ fontWeight: 500, fontSize: 12, maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                  {demand.title}
                                </div>
                              </td>
                              <td style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                                {client?.company ?? client?.name}
                              </td>
                              <td>
                                <span style={{ fontSize: 11, color: 'var(--text-tertiary)' }}>{demand.area}</span>
                              </td>
                              <td>
                                <span className={`status-badge status-danger`}>
                                  {DEMAND_STATUS_LABELS[demand.status]}
                                </span>
                              </td>
                              <td>
                                <span style={{
                                  fontSize: 11,
                                  fontWeight: 600,
                                  color: demand.priority === 'URGENT' ? 'var(--status-danger-text)' :
                                         demand.priority === 'HIGH' ? 'var(--status-warning-text)' : 'var(--text-tertiary)',
                                }}>
                                  {PRIORITY_LABELS[demand.priority]}
                                </span>
                              </td>
                            </tr>
                          )
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* Contratos expirando */}
            {expiringContracts.length > 0 && (
              <div className="card">
                <div className="card-header" style={{ paddingBottom: 16 }}>
                  <div className="section-header" style={{ marginBottom: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <Clock size={15} style={{ color: 'var(--status-warning-text)' }} />
                      <span className="section-title">Contratos Vencendo em Breve</span>
                    </div>
                    <Link href="/contracts" style={{ fontSize: 12, color: 'var(--interactive-primary)', textDecoration: 'none' }}>
                      Ver todos
                    </Link>
                  </div>
                </div>
                <div style={{ padding: '0 24px 20px', display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {expiringContracts.map(contract => {
                    const client = MOCK_CLIENTS.find(c => c.id === contract.clientId)
                    const daysLeft = contract.endDate
                      ? Math.ceil((new Date(contract.endDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24))
                      : null
                    return (
                      <div key={contract.id} style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '10px 12px',
                        borderRadius: 8,
                        backgroundColor: 'var(--surface-elevated)',
                        border: '1px solid var(--surface-border)',
                      }}>
                        <div>
                          <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>
                            {client?.company ?? client?.name}
                          </div>
                          <div style={{ fontSize: 11, color: 'var(--text-tertiary)', marginTop: 2 }}>
                            R$ {contract.value.toLocaleString('pt-BR')}/mês · vence em {format(parseISO(contract.endDate!), 'dd/MM/yyyy')}
                          </div>
                        </div>
                        <span
                          className={`status-badge ${daysLeft !== null && daysLeft <= 15 ? 'status-danger' : 'status-warning'}`}
                          style={{ fontSize: 11 }}
                        >
                          {daysLeft !== null ? `${daysLeft}d` : '—'}
                        </span>
                      </div>
                    )
                  })}
                </div>
              </div>
            )}
          </div>

          {/* COLUNA LATERAL */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

            {/* Próximas Reuniões */}
            <div className="card">
              <div className="card-header" style={{ paddingBottom: 16 }}>
                <div className="section-header" style={{ marginBottom: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Calendar size={15} style={{ color: 'var(--interactive-primary)' }} />
                    <span className="section-title">Próximas Reuniões</span>
                  </div>
                  <Link href="/meetings" style={{ fontSize: 12, color: 'var(--interactive-primary)', textDecoration: 'none' }}>
                    Agenda
                  </Link>
                </div>
              </div>
              <div style={{ padding: '0 24px 20px', display: 'flex', flexDirection: 'column', gap: 8 }}>
                {upcomingMeetings.length === 0 ? (
                  <div className="empty-state" style={{ padding: '16px 0' }}>
                    <div className="empty-state-title">Nenhuma reunião agendada</div>
                  </div>
                ) : (
                  upcomingMeetings.slice(0, 4).map(meeting => {
                    const organizer = MOCK_USERS.find(u => u.id === meeting.organizerId)
                    const client = MOCK_CLIENTS.find(c => c.id === meeting.clientId)
                    return (
                      <div key={meeting.id} style={{
                        padding: '10px 12px',
                        borderRadius: 8,
                        backgroundColor: 'var(--surface-elevated)',
                        border: '1px solid var(--surface-border)',
                        borderLeft: '3px solid var(--interactive-primary)',
                      }}>
                        <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', lineHeight: 1.3, marginBottom: 4 }}>
                          {meeting.title}
                        </div>
                        <div style={{ fontSize: 11, color: 'var(--status-info-text)', fontWeight: 600, marginBottom: 2 }}>
                          {formatMeetingDate(meeting.scheduledAt)}
                        </div>
                        <div style={{ fontSize: 11, color: 'var(--text-tertiary)' }}>
                          {client ? client.company ?? client.name : 'Interno'} · {meeting.durationMins}min
                        </div>
                      </div>
                    )
                  })
                )}
              </div>
            </div>

            {/* Ranking rápido */}
            <div className="card">
              <div className="card-header" style={{ paddingBottom: 16 }}>
                <div className="section-header" style={{ marginBottom: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Trophy size={15} style={{ color: '#facc15' }} />
                    <span className="section-title">Ranking da Equipe</span>
                  </div>
                  <Link href="/ranking" style={{ fontSize: 12, color: 'var(--interactive-primary)', textDecoration: 'none' }}>
                    Completo
                  </Link>
                </div>
              </div>
              <div style={{ padding: '0 24px 20px', display: 'flex', flexDirection: 'column', gap: 6 }}>
                {leaderboard.slice(0, 6).map((profile) => {
                  const rankUser = MOCK_USERS.find(u => u.id === profile.userId)
                  if (!rankUser) return null

                  const rankColors: Record<number, string> = {
                    1: '#facc15',
                    2: '#94a3b8',
                    3: '#c97c28',
                  }
                  const isCurrentUser = rankUser.id === user.id

                  return (
                    <div key={profile.id} style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      padding: '8px 10px',
                      borderRadius: 8,
                      backgroundColor: isCurrentUser
                        ? 'var(--interactive-primary-subtle)'
                        : 'transparent',
                      border: `1px solid ${isCurrentUser ? 'var(--interactive-primary-subtle)' : 'transparent'}`,
                    }}>
                      <div style={{
                        width: 22,
                        height: 22,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: profile.rank <= 3 ? 13 : 11,
                        fontWeight: 700,
                        color: rankColors[profile.rank] ?? 'var(--text-tertiary)',
                        flexShrink: 0,
                      }}>
                        {profile.rank <= 3 ? ['🥇', '🥈', '🥉'][profile.rank - 1] : `#${profile.rank}`}
                      </div>
                      <div className="avatar avatar-sm" style={{ flexShrink: 0 }}>
                        {getInitials(rankUser.name)}
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{
                          fontSize: 12,
                          fontWeight: isCurrentUser ? 700 : 500,
                          color: isCurrentUser ? 'var(--interactive-primary)' : 'var(--text-primary)',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        }}>
                          {rankUser.name.split(' ')[0]}
                          {isCurrentUser && <span style={{ fontSize: 10, marginLeft: 4, color: 'var(--text-tertiary)' }}>(você)</span>}
                        </div>
                        <div style={{ fontSize: 10, color: 'var(--text-tertiary)' }}>
                          {ROLE_LABELS[rankUser.roleType]}
                        </div>
                      </div>
                      <div style={{
                        fontSize: 13,
                        fontWeight: 700,
                        color: profile.isOnTightrope
                          ? 'var(--status-danger-text)'
                          : 'var(--text-primary)',
                        fontFamily: "'JetBrains Mono', monospace",
                      }}>
                        {profile.currentScore}
                        {profile.isOnTightrope && ' ⚠️'}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Links rápidos */}
            <div className="card">
              <div className="card-header" style={{ paddingBottom: 16 }}>
                <span className="section-title">Links Rápidos</span>
              </div>
              <div style={{
                padding: '0 24px 20px',
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 8,
              }}>
                {[
                  { label: 'Nova Demanda', href: '/demands/new', icon: '📋' },
                  { label: 'Novo Cliente', href: '/clients/new', icon: '👤' },
                  { label: 'Registrar Op.', href: '/operation/new', icon: '📝' },
                  { label: 'Academy', href: '/academy', icon: '🎓' },
                  { label: 'Documentos', href: '/documents', icon: '📁' },
                  { label: 'Meu Ranking', href: '/ranking', icon: '🏆' },
                ].map(link => (
                  <Link
                    key={link.href}
                    href={link.href}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      padding: '8px 10px',
                      borderRadius: 8,
                      backgroundColor: 'var(--surface-elevated)',
                      border: '1px solid var(--surface-border)',
                      textDecoration: 'none',
                      fontSize: 12,
                      color: 'var(--text-secondary)',
                      transition: 'all 120ms',
                      fontWeight: 500,
                    }}
                    onMouseEnter={e => {
                      (e.currentTarget as HTMLAnchorElement).style.backgroundColor = 'var(--interactive-primary-subtle)'
                      ;(e.currentTarget as HTMLAnchorElement).style.color = 'var(--text-primary)'
                      ;(e.currentTarget as HTMLAnchorElement).style.borderColor = 'var(--interactive-primary-subtle)'
                    }}
                    onMouseLeave={e => {
                      (e.currentTarget as HTMLAnchorElement).style.backgroundColor = 'var(--surface-elevated)'
                      ;(e.currentTarget as HTMLAnchorElement).style.color = 'var(--text-secondary)'
                      ;(e.currentTarget as HTMLAnchorElement).style.borderColor = 'var(--surface-border)'
                    }}
                  >
                    <span style={{ fontSize: 14 }}>{link.icon}</span>
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>
    </AppShell>
  )
}
