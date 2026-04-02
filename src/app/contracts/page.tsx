'use client'

import { useState } from 'react'
import Link from 'next/link'
import { AppShell } from '@/components/layout/AppShell'
import { MOCK_CONTRACTS } from '@/mocks/contracts'
import { MOCK_CLIENTS } from '@/mocks/clients'
import { CONTRACT_STATUS_LABELS, CONTRACT_STATUS_COLORS } from '@/constants'
import { usePermissions } from '@/lib/auth/context'
import { can } from '@/lib/permissions/engine'
import { Plus, Search, Filter, FileText, ArrowUpRight, DollarSign, Clock, AlertTriangle } from 'lucide-react'
import { format, parseISO } from 'date-fns'
import { ptBR } from 'date-fns/locale'

export default function ContractsListPage() {
  const permissions = usePermissions()
  const canWrite = can(permissions, 'contracts', 'write')
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('ALL')

  // Derive stats
  const activeContracts = MOCK_CONTRACTS.filter(c => c.status === 'ACTIVE').length
  const totalValue = MOCK_CONTRACTS.filter(c => c.status === 'ACTIVE').reduce((acc, curr) => acc + curr.value, 0)
  const expiringContracts = MOCK_CONTRACTS.filter(c => c.status === 'EXPIRING_SOON').length

  // Filter contracts
  const filteredContracts = MOCK_CONTRACTS.filter(c => {
    const client = MOCK_CLIENTS.find(cl => cl.id === c.clientId)
    const matchesSearch = client?.company?.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          client?.name.toLowerCase().includes(searchTerm.toLowerCase())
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
              Gestão de Contratos
            </h1>
            <p style={{ fontSize: 13, color: 'var(--text-tertiary)' }}>
              Controle de MRR, renovações e franquias operacionais da carteira.
            </p>
          </div>
          {canWrite && (
            <button className="btn btn-primary">
              <Plus size={16} />
              Novo Contrato
            </button>
          )}
        </div>

        {/* Top Cards */}
        <div className="stats-grid" style={{ marginBottom: 24 }}>
          <div className="stat-card">
            <div className="stat-card-label">Contratos Ativos</div>
            <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
              <div className="stat-card-value">{activeContracts}</div>
              <div style={{ 
                width: 32, height: 32, borderRadius: 8, 
                backgroundColor: 'var(--status-info-bg)', color: 'var(--status-info-text)',
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
                <FileText size={16} />
              </div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-card-label">MRR Ativo (Mensalidade)</div>
            <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
              <div className="stat-card-value" style={{ fontSize: 22 }}>
                R$ {totalValue.toLocaleString('pt-BR')}
              </div>
              <div style={{ 
                width: 32, height: 32, borderRadius: 8, 
                backgroundColor: 'var(--status-active-bg)', color: 'var(--status-active-text)',
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
                <DollarSign size={16} />
              </div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-card-label">Vencendo nos Próx. 45 dias</div>
            <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
              <div className="stat-card-value">{expiringContracts}</div>
              <div style={{ 
                width: 32, height: 32, borderRadius: 8, 
                backgroundColor: expiringContracts > 0 ? 'var(--status-warning-bg)' : 'var(--surface-overlay)', 
                color: expiringContracts > 0 ? 'var(--status-warning-text)' : 'var(--text-tertiary)',
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
                {expiringContracts > 0 ? <AlertTriangle size={16} /> : <Clock size={16} />}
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
              placeholder="Buscar por cliente..." 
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
                <option value="EXPIRING_SOON">Vencendo em breve</option>
                <option value="NEGOTIATING">Em Negociação</option>
                <option value="EXPIRED">Expirados</option>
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
                  <th>Tipo</th>
                  <th>Valor</th>
                  <th>Status</th>
                  <th>Vigência</th>
                  <th style={{ textAlign: 'right' }}>Ações</th>
                </tr>
              </thead>
              <tbody>
                {filteredContracts.length === 0 ? (
                  <tr>
                    <td colSpan={6} style={{ textAlign: 'center', padding: '48px 0' }}>
                      <div className="empty-state" style={{ padding: 0 }}>
                        <div className="empty-state-title">Nenhum contrato encontrado</div>
                        <div className="empty-state-description">Altere os filtros ou adicione um novo contrato.</div>
                      </div>
                    </td>
                  </tr>
                ) : (
                  filteredContracts.map((contract) => {
                    const client = MOCK_CLIENTS.find(c => c.id === contract.clientId)
                    const statusClass = CONTRACT_STATUS_COLORS[contract.status]

                    return (
                      <tr key={contract.id}>
                        <td>
                          <div style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: 13 }}>
                            {client?.company || client?.name || 'Cliente Removido'}
                          </div>
                        </td>
                        <td>
                          <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                            {contract.type === 'MONTHLY' ? 'Mensal' : 
                             contract.type === 'QUARTERLY' ? 'Trimestral' :
                             contract.type === 'ANNUAL' ? 'Anual' : 'Demanda Pontual'}
                          </span>
                        </td>
                        <td>
                          <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-primary)' }}>
                            R$ {contract.value.toLocaleString('pt-BR')}
                          </span>
                        </td>
                        <td>
                          <span className={`status-badge ${statusClass}`}>
                            {CONTRACT_STATUS_LABELS[contract.status]}
                          </span>
                        </td>
                        <td>
                          <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                            {format(parseISO(contract.startDate), "dd/MM/yy", { locale: ptBR })} 
                            {' → '}
                            {contract.endDate ? format(parseISO(contract.endDate), "dd/MM/yy", { locale: ptBR }) : 'Indeterminado'}
                          </div>
                        </td>
                        <td style={{ textAlign: 'right' }}>
                          <Link 
                            href={`/clients/${contract.clientId}/contract`}
                            className="btn btn-ghost btn-sm"
                            style={{ padding: '6px 12px' }}
                          >
                            Ver Detalhes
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
