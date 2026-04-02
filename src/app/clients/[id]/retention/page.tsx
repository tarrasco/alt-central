'use client'

import { getMockClientById } from '@/mocks/clients'
import { HEALTH_COLORS, HEALTH_LABELS } from '@/constants'
import { AlertCircle, Target, TrendingDown, ArrowRight, ShieldAlert, History } from 'lucide-react'

import { use } from 'react'

export default function ClientRetentionPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const client = getMockClientById(id)
  
  if (!client) return null

  const healthColor = HEALTH_COLORS[client.healthStatus]
  const isAtRisk = client.status === 'AT_RISK' || client.healthStatus === 'CRITICAL'

  return (
    <div className="animate-fade-in" style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 24 }}>
      
      {/* Coluna Principal */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        
        {isAtRisk && (
          <div style={{ 
            padding: '16px 20px', 
            borderRadius: 8, 
            backgroundColor: 'var(--status-danger-bg)', 
            border: '1px solid var(--status-danger-border)',
            display: 'flex', gap: 16, alignItems: 'flex-start' 
          }}>
            <ShieldAlert size={20} style={{ color: 'var(--status-danger-text)', flexShrink: 0, marginTop: 2 }} />
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--status-danger-text)', marginBottom: 4 }}>
                Risco de Churn Detectado
              </div>
              <div style={{ fontSize: 13, color: 'var(--text-primary)', lineHeight: 1.5 }}>
                Esta conta está mapeada como em risco (Health Score abaixo da meta). Um plano de ação de recuperação deve ser ativado pela liderança e CS responsável.
              </div>
            </div>
          </div>
        )}

        <div className="card">
          <div className="card-header" style={{ paddingBottom: 16, borderBottom: '1px solid var(--surface-border)', marginBottom: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Target size={16} style={{ color: 'var(--interactive-primary)' }} />
              <span className="section-title">Análise de Saúde da Conta</span>
            </div>
          </div>

          <div style={{ padding: '0 24px 24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 32, marginBottom: 32 }}>
              
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 48, fontWeight: 800, color: `var(--${healthColor}-text)`, lineHeight: 1, marginBottom: 8 }}>
                  {client.healthScore}
                </div>
                <div className={`status-badge status-${client.healthStatus === 'CRITICAL' ? 'danger' : client.healthStatus === 'ATTENTION' ? 'warning' : 'active'}`}>
                  {HEALTH_LABELS[client.healthStatus]}
                </div>
              </div>

              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                  <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)' }}>0 (Crítico)</span>
                  <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)' }}>100 (Excelente)</span>
                </div>
                <div style={{ width: '100%', height: 12, backgroundColor: 'var(--surface-overlay)', borderRadius: 6, position: 'relative', overflow: 'hidden' }}>
                  <div style={{ 
                    position: 'absolute', top: 0, left: 0, height: '100%', width: `${client.healthScore}%`,
                    background: `linear-gradient(90deg, var(--status-danger-text) 0%, var(--status-warning-text) 50%, var(--status-active-text) 100%)`
                  }} />
                  <div style={{ position: 'absolute', top: 0, left: `${client.healthScore}%`, width: 4, height: '100%', backgroundColor: 'var(--surface-card)', transform: 'translateX(-50%)' }} />
                </div>
              </div>
            </div>

            <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 16 }}>
              Fatores de Risco Atuais
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {/* Fake risk factors based on mock score */}
              {client.healthScore < 80 ? (
                <>
                  <div style={{ display: 'flex', gap: 12, padding: 12, backgroundColor: 'var(--surface-elevated)', borderRadius: 8, border: '1px solid var(--surface-border)' }}>
                    <TrendingDown size={16} style={{ color: 'var(--status-warning-text)', flexShrink: 0 }} />
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-primary)' }}>Atrasos Recentes em Demandas</div>
                      <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>O tempo médio de aprovação do cliente aumentou 2 dias neste mês.</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 12, padding: 12, backgroundColor: 'var(--surface-elevated)', borderRadius: 8, border: '1px solid var(--surface-border)' }}>
                    <AlertCircle size={16} style={{ color: 'var(--status-danger-text)', flexShrink: 0 }} />
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-primary)' }}>Baixo Engajamento Retorno</div>
                      <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Nenhum material visualizado nas últimas 2 rodadas.</div>
                    </div>
                  </div>
                </>
              ) : (
                <div className="empty-state" style={{ padding: '16px 0' }}>
                  <div className="empty-state-title" style={{ color: 'var(--status-active-text)' }}>Conta Saudável</div>
                  <div className="empty-state-description">Nenhum fator de risco severo detectado.</div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Coluna Lateral */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        
        <div className="card">
          <div className="card-header" style={{ paddingBottom: 16, borderBottom: '1px solid var(--surface-border)', marginBottom: 16 }}>
            <span className="section-title">Ações Anti-Churn</span>
          </div>
          <div style={{ padding: '0 24px 20px', display: 'flex', flexDirection: 'column', gap: 12 }}>
            <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'flex-start' }}>
              Registrar Ação Preventiva
              <ArrowRight size={14} style={{ marginLeft: 'auto' }} />
            </button>
            <button className="btn btn-secondary" style={{ width: '100%', justifyContent: 'flex-start' }}>
              Agendar Call Crítica
            </button>
          </div>
        </div>

        <div className="card">
          <div className="card-header" style={{ paddingBottom: 16, borderBottom: '1px solid var(--surface-border)', marginBottom: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <History size={16} style={{ color: 'var(--text-tertiary)' }} />
              <span className="section-title">Histórico de Score</span>
            </div>
          </div>
          <div style={{ padding: '0 24px 20px' }}>
            <div className="empty-state" style={{ padding: '16px 0' }}>
              <div className="empty-state-description">Os históricos começarão a ser gerados após 30 dias de operação automatizada.</div>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}
