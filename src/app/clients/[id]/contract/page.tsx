'use client'

import { getMockClientById } from '@/mocks/clients'
import { MOCK_CONTRACTS } from '@/mocks/contracts'
import { CONTRACT_STATUS_LABELS, CONTRACT_STATUS_COLORS } from '@/constants'
import { FileText, Calendar, DollarSign, Download, Lock } from 'lucide-react'
import { format, parseISO } from 'date-fns'
import { ptBR } from 'date-fns/locale'

import { use } from 'react'

export default function ClientContractPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const client = getMockClientById(id)
  
  if (!client) return null

  const contract = MOCK_CONTRACTS.find(c => c.clientId === client.id)

  if (!contract) {
    return (
      <div className="empty-state animate-fade-in" style={{ padding: '64px 0' }}>
        <FileText size={32} style={{ color: 'var(--text-disabled)', marginBottom: 16 }} />
        <h3 className="empty-state-title">Nenhum contrato ativo</h3>
        <p className="empty-state-description">Este cliente não possui um contrato vinculado no momento.</p>
        <button className="btn btn-primary" style={{ marginTop: 16 }}>
          Adicionar Contrato
        </button>
      </div>
    )
  }

  const statusClass = CONTRACT_STATUS_COLORS[contract.status]

  return (
    <div className="animate-fade-in" style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 24 }}>
      
      {/* Coluna Principal */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        <div className="card">
          <div className="card-header" style={{ paddingBottom: 16, borderBottom: '1px solid var(--surface-border)', marginBottom: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <FileText size={16} style={{ color: 'var(--interactive-primary)' }} />
              <span className="section-title">Contrato Atual</span>
            </div>
            <span className={`status-badge ${statusClass}`}>
              {CONTRACT_STATUS_LABELS[contract.status]}
            </span>
          </div>

          <div style={{ padding: '0 24px 24px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginBottom: 24 }}>
              <div>
                <div style={{ fontSize: 11, color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600, marginBottom: 4 }}>Modelo</div>
                <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--text-primary)' }}>
                  {contract.type === 'MONTHLY' ? 'Mensal (MRR)' : 
                   contract.type === 'QUARTERLY' ? 'Trimestral' :
                   contract.type === 'ANNUAL' ? 'Anual' : 'Demanda Pontual (Fee)'}
                </div>
              </div>
              <div>
                <div style={{ fontSize: 11, color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600, marginBottom: 4 }}>Valor Original</div>
                <div style={{ fontSize: 18, fontWeight: 600, color: 'var(--text-primary)' }}>
                  R$ {contract.value.toLocaleString('pt-BR')}
                </div>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginBottom: 24 }}>
              <div>
                <div style={{ fontSize: 11, color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600, marginBottom: 4 }}>Data de Início</div>
                <div style={{ fontSize: 14, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Calendar size={14} style={{ color: 'var(--text-tertiary)' }} />
                  {format(parseISO(contract.startDate), "dd 'de' MMMM 'de' yyyy", { locale: ptBR })}
                </div>
              </div>
              <div>
                <div style={{ fontSize: 11, color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600, marginBottom: 4 }}>Vencimento</div>
                <div style={{ fontSize: 14, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Calendar size={14} style={{ color: 'var(--text-tertiary)' }} />
                  {contract.endDate 
                    ? format(parseISO(contract.endDate), "dd 'de' MMMM 'de' yyyy", { locale: ptBR }) 
                    : 'Indeterminado'}
                </div>
              </div>
            </div>

            <div style={{ backgroundColor: 'var(--surface-elevated)', borderRadius: 8, padding: 16, border: '1px solid var(--surface-border)' }}>
              <div style={{ fontSize: 11, color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600, marginBottom: 8 }}>Escopo Resumido</div>
              <div style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                {contract.notes ? contract.notes : 'Nenhum detalhe de escopo estruturado salvo neste contrato.'}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Coluna Lateral */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        
        <div className="card">
          <div className="card-header" style={{ paddingBottom: 16, borderBottom: '1px solid var(--surface-border)', marginBottom: 16 }}>
            <span className="section-title">Ações e Arquivos</span>
          </div>
          <div style={{ padding: '0 24px 20px', display: 'flex', flexDirection: 'column', gap: 12 }}>
            <button className="btn btn-secondary" style={{ width: '100%', justifyContent: 'flex-start' }} disabled={!contract.fileUrl}>
              <Download size={14} />
              Baixar PDF do Contrato
            </button>
            <button className="btn btn-secondary" style={{ width: '100%', justifyContent: 'flex-start' }}>
              <DollarSign size={14} />
              Ver Faturas Associadas
            </button>
          </div>
        </div>

        <div className="card">
          <div style={{ padding: 24, display: 'flex', gap: 12, alignItems: 'flex-start' }}>
            <Lock size={16} style={{ color: 'var(--text-tertiary)', flexShrink: 0, marginTop: 2 }} />
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 4 }}>Segurança e Acesso</div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                Os detalhes deste contrato são visíveis apenas para os cargos: CEO, Manager e Financeiro.
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}
