'use client'

import { useState } from 'react'
import Link from 'next/link'
import { AppShell } from '@/components/layout/AppShell'
import { MOCK_CLIENTS } from '@/mocks/clients'
import { CLIENT_STATUS_LABELS, CLIENT_STATUS_COLORS, HEALTH_LABELS, HEALTH_COLORS } from '@/constants'
import { usePermissions } from '@/lib/auth/context'
import { can } from '@/lib/permissions/engine'
import { Plus, Search, Filter, MoreHorizontal, ArrowUpRight, TrendingDown, Activity, Users } from 'lucide-react'
import { format, parseISO } from 'date-fns'
import { ptBR } from 'date-fns/locale'

export default function ClientsListPage() {
  const permissions = usePermissions()
  const canWrite = can(permissions, 'clients', 'write')
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('ALL')

  // Derive stats
  const activeCount = MOCK_CLIENTS.filter(c => c.status === 'ACTIVE').length
  const onboardingCount = MOCK_CLIENTS.filter(c => c.status === 'ONBOARDING').length
  const atRiskCount = MOCK_CLIENTS.filter(c => c.status === 'AT_RISK' || c.healthStatus === 'CRITICAL').length

  // Filter clients
  const filteredClients = MOCK_CLIENTS.filter(c => {
    const matchesSearch = c.company?.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          c.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'ALL' || c.status === statusFilter
    return matchesSearch && matchesStatus
  })

  return (
    <AppShell>
      <div className="page-container animate-fade-in">
        
        {/* Header */}
        <div className="section-header" style={{ marginBottom: 32 }}>
          <div>
            <h1 style={{ fontSize: 24, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 4 }}>
              Gestão de Clientes
            </h1>
            <p style={{ fontSize: 13, color: 'var(--text-tertiary)' }}>
              Acompanhamento 360 da carteira, onboarding e saúde das contas.
            </p>
          </div>
          {canWrite && (
            <Link href="/clients/new" className="btn btn-primary">
              <Plus size={16} />
              Novo Cliente
            </Link>
          )}
        </div>

        {/* Top Cards */}
        <div className="stats-grid" style={{ marginBottom: 24 }}>
          <div className="stat-card">
            <div className="stat-card-label">Clientes Ativos</div>
            <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
              <div className="stat-card-value">{activeCount}</div>
              <div style={{ 
                width: 32, height: 32, borderRadius: 8, 
                backgroundColor: 'var(--status-active-bg)', color: 'var(--status-active-text)',
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
                <Users size={16} />
              </div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-card-label">Em Onboarding</div>
            <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
              <div className="stat-card-value">{onboardingCount}</div>
              <div style={{ 
                width: 32, height: 32, borderRadius: 8, 
                backgroundColor: 'var(--status-onboarding-bg)', color: 'var(--status-onboarding-text)',
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
                <Activity size={16} />
              </div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-card-label">Contas em Risco</div>
            <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
              <div className="stat-card-value">{atRiskCount}</div>
              <div style={{ 
                width: 32, height: 32, borderRadius: 8, 
                backgroundColor: atRiskCount > 0 ? 'var(--status-danger-bg)' : 'var(--surface-overlay)', 
                color: atRiskCount > 0 ? 'var(--status-danger-text)' : 'var(--text-tertiary)',
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
                <TrendingDown size={16} />
              </div>
            </div>
          </div>
        </div>

        {/* Toolbar */}
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between', 
          gap: 16,
          marginBottom: 16 
        }}>
          <div style={{ position: 'relative', width: 320 }}>
            <Search size={14} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-tertiary)' }} />
            <input 
              type="text" 
              className="input" 
              placeholder="Buscar por nome ou empresa..." 
              style={{ paddingLeft: 34 }}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div style={{ display: 'flex', gap: 12 }}>
            <div style={{ position: 'relative' }}>
              <Filter size={14} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-tertiary)' }} />
              <select 
                className="input" 
                style={{ paddingLeft: 34, appearance: 'none', paddingRight: 32 }}
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="ALL">Todos os Status</option>
                <option value="ACTIVE">Ativos</option>
                <option value="ONBOARDING">Em Onboarding</option>
                <option value="AT_RISK">Em Risco</option>
                <option value="CHURNED">Churned</option>
              </select>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="card">
          <div className="table-wrapper">
            <table className="alt-table">
              <thead>
                <tr>
                  <th>Cliente</th>
                  <th>Setor</th>
                  <th>Status</th>
                  <th>Saúde da Conta</th>
                  <th>Parceria Desde</th>
                  <th style={{ textAlign: 'right' }}>Ações</th>
                </tr>
              </thead>
              <tbody>
                {filteredClients.length === 0 ? (
                  <tr>
                    <td colSpan={6} style={{ textAlign: 'center', padding: '48px 0' }}>
                      <div className="empty-state" style={{ padding: 0 }}>
                        <div className="empty-state-title">Nenhum cliente encontrado</div>
                        <div className="empty-state-description">Altere os filtros ou adicione um novo cliente.</div>
                      </div>
                    </td>
                  </tr>
                ) : (
                  filteredClients.map((client) => {
                    const healthColor = HEALTH_COLORS[client.healthStatus]
                    const statusClass = CLIENT_STATUS_COLORS[client.status]

                    return (
                      <tr key={client.id}>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                            <div className="avatar avatar-sm">
                              {(client.company || client.name).substring(0, 2).toUpperCase()}
                            </div>
                            <div>
                              <div style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: 13 }}>
                                {client.company || client.name}
                              </div>
                              <div style={{ fontSize: 11, color: 'var(--text-tertiary)', marginTop: 2 }}>
                                {client.name} · {client.email}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td>
                          <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                            {client.sector || '—'}
                          </span>
                        </td>
                        <td>
                          <span className={`status-badge ${statusClass}`}>
                            {CLIENT_STATUS_LABELS[client.status]}
                          </span>
                        </td>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <div style={{ 
                              flex: 1, 
                              height: 6, 
                              backgroundColor: 'var(--surface-overlay)', 
                              borderRadius: 3,
                              overflow: 'hidden',
                              maxWidth: 80
                            }}>
                              <div style={{ 
                                width: `${client.healthScore}%`, 
                                height: '100%', 
                                backgroundColor: `var(--${healthColor}-text)` 
                              }} />
                            </div>
                            <span style={{ fontSize: 12, fontWeight: 600, color: `var(--${healthColor}-text)` }}>
                              {client.healthScore}
                            </span>
                          </div>
                        </td>
                        <td>
                          <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                            {format(parseISO(client.startedAt || new Date().toISOString()), "MMM yyyy", { locale: ptBR })}
                          </span>
                        </td>
                        <td style={{ textAlign: 'right' }}>
                          <Link 
                            href={`/clients/${client.id}`}
                            className="btn btn-ghost btn-sm"
                            style={{ padding: '6px 12px' }}
                          >
                            Visão 360
                            <ArrowUpRight size={14} style={{ marginLeft: 4 }} />
                          </Link>
                        </td>
                      </tr>
                    )
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
        
      </div>
    </AppShell>
  )
}
