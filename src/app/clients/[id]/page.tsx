'use client'

import { getMockClientById, getClientContactsByClientId } from '@/mocks/clients'
import { MOCK_USERS } from '@/mocks/users'
import { ROLE_LABELS } from '@/constants'
import { User, Calendar, Briefcase, Info, ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import { use } from 'react'
import { format, parseISO } from 'date-fns'
import { ptBR } from 'date-fns/locale'

export default function ClientOverviewPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const client = getMockClientById(id)
  
  if (!client) return null // handled by layout

  const contacts = getClientContactsByClientId(client.id)
  const cs = MOCK_USERS.find(u => u.id === client.csId)
  const manager = MOCK_USERS.find(u => u.id === client.managerId)

  return (
    <div className="animate-fade-in" style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 24 }}>
      
      {/* Coluna Principal */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        
        {/* Contatos */}
        <div className="card">
          <div className="card-header" style={{ paddingBottom: 16 }}>
            <div className="section-header" style={{ marginBottom: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <User size={16} style={{ color: 'var(--interactive-primary)' }} />
                <span className="section-title">Contatos do Cliente</span>
              </div>
              <button className="btn btn-ghost btn-sm">Adicionar Contato</button>
            </div>
          </div>
          <div style={{ padding: '0 24px 24px' }}>
            {contacts.length === 0 ? (
              <div className="empty-state" style={{ padding: '24px 0' }}>
                <span className="empty-state-title">Nenhum contato cadastrado</span>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {contacts.map(contact => (
                  <div key={contact.id} style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    padding: '12px 16px', borderRadius: 8,
                    backgroundColor: contact.isPrimary ? 'var(--interactive-primary-subtle)' : 'var(--surface-elevated)',
                    border: `1px solid ${contact.isPrimary ? 'var(--interactive-primary-subtle)' : 'var(--surface-border)'}`
                  }}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                        <span style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: 13 }}>{contact.name}</span>
                        {contact.isPrimary && (
                          <span style={{ fontSize: 10, backgroundColor: 'var(--interactive-primary)', color: 'white', padding: '1px 6px', borderRadius: 999, fontWeight: 600 }}>
                            Principal
                          </span>
                        )}
                      </div>
                      <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                        {contact.role} · {contact.email} · {contact.phone}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Resumo Rápido — Placeholder para Módulos */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          <div className="card" style={{ padding: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
              <Briefcase size={16} style={{ color: 'var(--text-tertiary)' }} />
              <div style={{ fontWeight: 600, fontSize: 13, color: 'var(--text-primary)' }}>Contrato Atual</div>
            </div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 12 }}>
              Ver detalhes de faturamento, franquia e ciclo atual.
            </div>
            <Link href={`/clients/${client.id}/contract`} style={{ fontSize: 12, fontWeight: 500, color: 'var(--interactive-primary)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 4 }}>
              Ver Contrato <ArrowUpRight size={12} />
            </Link>
          </div>
          
          <div className="card" style={{ padding: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
              <Info size={16} style={{ color: 'var(--text-tertiary)' }} />
              <div style={{ fontWeight: 600, fontSize: 13, color: 'var(--text-primary)' }}>Registro Operacional</div>
            </div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 12 }}>
              Histórico de interações, envios e ocorrências operacionais.
            </div>
            <Link href={`/clients/${client.id}/operation`} style={{ fontSize: 12, fontWeight: 500, color: 'var(--interactive-primary)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 4 }}>
              Ver Registros <ArrowUpRight size={12} />
            </Link>
          </div>
        </div>

      </div>

      {/* Coluna Lateral */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        
        {/* Equipe Responsável */}
        <div className="card">
          <div className="card-header" style={{ paddingBottom: 16, borderBottom: '1px solid var(--surface-border)', marginBottom: 16 }}>
            <span className="section-title">Equipe Responsável</span>
          </div>
          <div style={{ padding: '0 24px 20px', display: 'flex', flexDirection: 'column', gap: 16 }}>
            
            {cs && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div className="avatar avatar-md">{cs.name.split(' ').map(n=>n[0]).slice(0,2).join('')}</div>
                <div>
                  <div style={{ fontSize: 10, color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600, marginBottom: 2 }}>Customer Success</div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>{cs.name}</div>
                </div>
              </div>
            )}

            {manager && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div className="avatar avatar-md">{manager.name.split(' ').map(n=>n[0]).slice(0,2).join('')}</div>
                <div>
                  <div style={{ fontSize: 10, color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600, marginBottom: 2 }}>Gerente da Conta</div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>{manager.name}</div>
                </div>
              </div>
            )}
            
          </div>
        </div>

        {/* Informações da Conta */}
        <div className="card">
          <div className="card-header" style={{ paddingBottom: 16, borderBottom: '1px solid var(--surface-border)', marginBottom: 16 }}>
            <span className="section-title">Dados da Conta</span>
          </div>
          <div style={{ padding: '0 24px 20px', display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div>
              <div style={{ fontSize: 11, color: 'var(--text-tertiary)', marginBottom: 2 }}>ID no Sistema</div>
              <div style={{ fontSize: 12, fontFamily: "'JetBrains Mono', monospace", color: 'var(--text-secondary)' }}>{client.id}</div>
            </div>
            <div>
              <div style={{ fontSize: 11, color: 'var(--text-tertiary)', marginBottom: 2 }}>Início da Parceria</div>
              <div style={{ fontSize: 13, color: 'var(--text-primary)' }}>
                {format(parseISO(client.startedAt || new Date().toISOString()), "dd 'de' MMMM 'de' yyyy", { locale: ptBR })}
              </div>
            </div>
            <div>
              <div style={{ fontSize: 11, color: 'var(--text-tertiary)', marginBottom: 2 }}>Origem</div>
              <div style={{ fontSize: 13, color: 'var(--text-primary)' }}>{client.origin || 'Não informada'}</div>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}
