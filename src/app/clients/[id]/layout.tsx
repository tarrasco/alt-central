'use client'

import { usePathname } from 'next/navigation'
import { use } from 'react'
import Link from 'next/link'
import { AppShell } from '@/components/layout/AppShell'
import { getMockClientById } from '@/mocks/clients'
import { CLIENT_STATUS_LABELS, CLIENT_STATUS_COLORS, HEALTH_COLORS } from '@/constants'
import { ArrowLeft, Building2, ChevronRight, Phone, Mail, Globe, MapPin, Edit } from 'lucide-react'
import { format, parseISO } from 'date-fns'
import { ptBR } from 'date-fns/locale'

export default function ClientLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ id: string }>
}) {
  const pathname = usePathname()
  const { id } = use(params)
  const client = getMockClientById(id)

  if (!client) {
    return (
      <AppShell>
        <div className="page-container">
          <div className="empty-state">
            <h2 className="empty-state-title">Cliente não encontrado</h2>
            <Link href="/clients" className="btn btn-primary" style={{ marginTop: 16 }}>
              Voltar para Clientes
            </Link>
          </div>
        </div>
      </AppShell>
    )
  }

  const healthColor = HEALTH_COLORS[client.healthStatus]
  const statusClass = CLIENT_STATUS_COLORS[client.status]

  const tabs = [
    { label: 'Visão Geral', href: `/clients/${client.id}` },
    { label: 'Contrato', href: `/clients/${client.id}/contract` },
    { label: 'Operação', href: `/clients/${client.id}/operation` },
    { label: 'Anti-Churn', href: `/clients/${client.id}/retention` },
  ]

  return (
    <AppShell>
      <div className="page-container animate-fade-in" style={{ paddingBottom: 0 }}>
        
        {/* Breadcrumb */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 24, fontSize: 13 }}>
          <Link href="/clients" style={{ color: 'var(--text-tertiary)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 4 }}>
            <ArrowLeft size={14} />
            Clientes
          </Link>
          <ChevronRight size={14} style={{ color: 'var(--text-disabled)' }} />
          <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>
            {client.company || client.name}
          </span>
        </div>

        {/* Client Header Card */}
        <div className="card" style={{ marginBottom: 24 }}>
          <div className="card-body" style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 24 }}>
            
            <div style={{ display: 'flex', gap: 20 }}>
              <div style={{ 
                width: 64, height: 64, borderRadius: 12, 
                background: 'linear-gradient(135deg, var(--brand-600), var(--brand-700))',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'white', fontSize: 24, fontWeight: 700, flexShrink: 0
              }}>
                {(client.company || client.name).substring(0, 2).toUpperCase()}
              </div>

              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
                  <h1 style={{ fontSize: 22, fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1 }}>
                    {client.company || client.name}
                  </h1>
                  <span className={`status-badge ${statusClass}`}>
                    {CLIENT_STATUS_LABELS[client.status]}
                  </span>
                </div>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap', color: 'var(--text-secondary)', fontSize: 13 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <Building2 size={14} />
                    {client.sector || 'Setor não informado'}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <Mail size={14} />
                    {client.email || 'Email não informado'}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <Phone size={14} />
                    {client.phone || 'Sem telefone'}
                  </div>
                  {client.website && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <Globe size={14} />
                      <a href={`https://${client.website}`} target="_blank" rel="noreferrer" style={{ color: 'var(--interactive-primary)' }}>
                        {client.website}
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 12 }}>
              <button className="btn btn-secondary btn-sm">
                <Edit size={14} /> Editar
              </button>
              
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 11, color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600, marginBottom: 4 }}>
                  Health Score
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: 24, fontWeight: 800, color: `var(--${healthColor}-text)`, lineHeight: 1 }}>
                    {client.healthScore}
                  </span>
                  <div style={{ width: 40, height: 4, backgroundColor: 'var(--surface-overlay)', borderRadius: 2, overflow: 'hidden' }}>
                    <div style={{ width: `${client.healthScore}%`, height: '100%', backgroundColor: `var(--${healthColor}-text)` }} />
                  </div>
                </div>
              </div>
            </div>

          </div>
          
          {/* Tabs Navigation */}
          <div style={{ 
            display: 'flex', 
            padding: '0 24px', 
            borderTop: '1px solid var(--surface-border)',
            gap: 24,
            overflowX: 'auto',
          }}>
            {tabs.map(tab => {
              const isActive = pathname === tab.href || (tab.href !== `/clients/${client.id}` && pathname.startsWith(tab.href))
              return (
                <Link
                  key={tab.href}
                  href={tab.href}
                  style={{
                    padding: '16px 0',
                    fontSize: 13,
                    fontWeight: isActive ? 600 : 500,
                    color: isActive ? 'var(--interactive-primary)' : 'var(--text-secondary)',
                    textDecoration: 'none',
                    borderBottom: `2px solid ${isActive ? 'var(--interactive-primary)' : 'transparent'}`,
                    transition: 'all 120ms',
                    whiteSpace: 'nowrap'
                  }}
                >
                  {tab.label}
                </Link>
              )
            })}
          </div>
        </div>

        {/* Tab Content */}
        <div style={{ paddingBottom: 48 }}>
          {children}
        </div>

      </div>
    </AppShell>
  )
}
