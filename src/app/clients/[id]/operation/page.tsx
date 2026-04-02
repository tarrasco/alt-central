'use client'

import { getMockClientById } from '@/mocks/clients'
import { Activity, Plus, Search, FileText } from 'lucide-react'

// Simulando registros para a interface
const MOCK_OPERATIONS = [
  { id: 'op_1', date: '2026-04-01T10:00:00Z', type: 'MEETING', title: 'Reunião de Alinhamento Mensal', description: 'Revisão das métricas e planejamento das pautas de abril.' },
  { id: 'op_2', date: '2026-03-25T14:30:00Z', type: 'DELIVERY', title: 'Entrega Campanha Páscoa', description: 'Materiais enviados e aprovados sem ressalvas.' },
  { id: 'op_3', date: '2026-03-10T09:15:00Z', type: 'INCIDENT', title: 'Atraso em Aprovação', description: 'Cliente demorou 5 dias além do SLA para aprovar vídeos institucionais.' },
]

import { use } from 'react'

export default function ClientOperationPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const client = getMockClientById(id)
  
  if (!client) return null

  return (
    <div className="animate-fade-in" style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 24 }}>
      
      {/* Coluna Principal */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        
        <div className="card">
          <div className="card-header" style={{ paddingBottom: 16, borderBottom: '1px solid var(--surface-border)', marginBottom: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Activity size={16} style={{ color: 'var(--interactive-primary)' }} />
              <span className="section-title">Timeline Operacional</span>
            </div>
            <div style={{ position: 'relative', width: 240 }}>
              <Search size={14} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-tertiary)' }} />
              <input 
                type="text" 
                className="input" 
                placeholder="Buscar eventos..." 
                style={{ paddingLeft: 34, height: 32, fontSize: 12 }}
              />
            </div>
          </div>

          <div style={{ padding: '0 24px 24px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 0, position: 'relative' }}>
              
              {/* Timeline Track */}
              <div style={{ position: 'absolute', left: 15, top: 16, bottom: 16, width: 2, backgroundColor: 'var(--surface-border)' }} />

              {/* Items */}
              {MOCK_OPERATIONS.map((op, i) => {
                const isMeeting = op.type === 'MEETING'
                const isIncident = op.type === 'INCIDENT'
                
                return (
                  <div key={op.id} style={{ display: 'flex', gap: 16, position: 'relative', paddingTop: i === 0 ? 0 : 24 }}>
                    
                    {/* Dot */}
                    <div style={{ 
                      width: 32, height: 32, borderRadius: '50%', flexShrink: 0, zIndex: 1,
                      backgroundColor: isIncident ? 'var(--status-danger-bg)' : isMeeting ? 'var(--status-info-bg)' : 'var(--status-active-bg)',
                      border: '2px solid var(--surface-card)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: isIncident ? 'var(--status-danger-text)' : isMeeting ? 'var(--status-info-text)' : 'var(--status-active-text)'
                    }}>
                      {isIncident ? <Activity size={14} /> : isMeeting ? <Activity size={14} /> : <FileText size={14} />}
                    </div>

                    {/* Content */}
                    <div style={{ 
                      flex: 1, backgroundColor: 'var(--surface-elevated)', borderRadius: 8, padding: 16,
                      border: '1px solid var(--surface-border)'
                    }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                        <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)' }}>{op.title}</div>
                        <div style={{ fontSize: 11, color: 'var(--text-tertiary)' }}>
                          {new Date(op.date).toLocaleDateString('pt-BR')} às {new Date(op.date).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                        </div>
                      </div>
                      <div style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                        {op.description}
                      </div>
                    </div>
                  </div>
                )
              })}

            </div>
          </div>
        </div>
      </div>

      {/* Coluna Lateral */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        
        <div className="card">
          <div className="card-header" style={{ paddingBottom: 16, borderBottom: '1px solid var(--surface-border)', marginBottom: 16 }}>
            <span className="section-title">Ações</span>
          </div>
          <div style={{ padding: '0 24px 20px', display: 'flex', flexDirection: 'column', gap: 12 }}>
            <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'flex-start' }}>
              <Plus size={14} />
              Registrar Evento
            </button>
            <button className="btn btn-secondary" style={{ width: '100%', justifyContent: 'flex-start' }}>
              <Activity size={14} />
              Registrar Incidente
            </button>
          </div>
        </div>

      </div>
    </div>
  )
}
