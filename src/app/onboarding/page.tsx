'use client'

import { useState } from 'react'
import Link from 'next/link'
import { AppShell } from '@/components/layout/AppShell'
import { MOCK_CLIENTS } from '@/mocks/clients'
import { DEFAULT_ONBOARDING_STEPS } from '@/constants'
import { CheckSquare, Search, ArrowRight, Clock, AlertTriangle } from 'lucide-react'
import { format, parseISO } from 'date-fns'
import { ptBR } from 'date-fns/locale'

export default function OnboardingListPage() {
  const [searchTerm, setSearchTerm] = useState('')

  // Clientes em processo de onboarding real ou apenas marcados como ONBOARDING
  const onboardingClients = MOCK_CLIENTS.filter(c => c.status === 'ONBOARDING')

  // Simulamos o estado de cada onboarding baseado nos dados do cliente para a UI
  const ongoingProcesses = onboardingClients.map(client => {
    // Fake progress based on something deterministic (like healthScore)
    const completedStepCount = Math.floor((client.healthScore / 100) * DEFAULT_ONBOARDING_STEPS.length)
    const isDelayed = client.healthScore < 70 // Simulate delay
    
    return {
      client,
      completedSteps: completedStepCount,
      totalSteps: DEFAULT_ONBOARDING_STEPS.length,
      currentStep: DEFAULT_ONBOARDING_STEPS[Math.min(completedStepCount, DEFAULT_ONBOARDING_STEPS.length - 1)],
      isDelayed,
      daysInProcess: Math.floor((Date.now() - new Date(client.startedAt || new Date().toISOString()).getTime()) / (1000 * 60 * 60 * 24))
    }
  }).filter(p => p.client.company?.toLowerCase().includes(searchTerm.toLowerCase()) || p.client.name.toLowerCase().includes(searchTerm.toLowerCase()))

  return (
    <AppShell>
      <div className="page-container animate-fade-in">
        
        <div className="section-header" style={{ marginBottom: 32 }}>
          <div>
            <h1 style={{ fontSize: 24, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 4 }}>
              Processos de Onboarding
            </h1>
            <p style={{ fontSize: 13, color: 'var(--text-tertiary)' }}>
              Acompanhe a ativação térmica de novos clientes e atrito nas etapas de adoção.
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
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
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 16 }}>
          {ongoingProcesses.length === 0 ? (
            <div className="card">
              <div className="empty-state" style={{ padding: '64px 0' }}>
                <CheckSquare size={32} style={{ color: 'var(--text-disabled)', marginBottom: 16 }} />
                <h3 className="empty-state-title">Nenhum onboarding em andamento</h3>
                <p className="empty-state-description">Todos os novos clientes foram ativados com sucesso.</p>
              </div>
            </div>
          ) : (
            ongoingProcesses.map(process => {
              const progressPercentage = Math.round((process.completedSteps / process.totalSteps) * 100)
              
              return (
                <div key={process.client.id} className="card" style={{ padding: 24, borderLeft: `4px solid ${process.isDelayed ? 'var(--status-danger-text)' : 'var(--status-onboarding-text)'}` }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 24 }}>
                    
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
                        <h2 style={{ fontSize: 16, fontWeight: 600, color: 'var(--text-primary)' }}>
                          {process.client.company || process.client.name}
                        </h2>
                        {process.isDelayed && (
                          <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 11, fontWeight: 600, color: 'var(--status-danger-text)', backgroundColor: 'var(--status-danger-bg)', padding: '2px 8px', borderRadius: 999 }}>
                            <AlertTriangle size={12} /> Atrasado
                          </span>
                        )}
                      </div>
                      
                      <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 12, color: 'var(--text-secondary)', marginBottom: 24 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                          <Clock size={14} /> {process.daysInProcess} dias em processo
                        </div>
                        <div>
                          Iniciado em {format(parseISO(process.client.startedAt || new Date().toISOString()), "dd/MM/yyyy")}
                        </div>
                      </div>

                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                          <span style={{ fontSize: 12, fontWeight: 500, color: 'var(--text-primary)' }}>
                            Etapa Atual: <span style={{ color: 'var(--text-secondary)' }}>{process.currentStep.title}</span>
                          </span>
                          <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--interactive-primary)' }}>
                            {progressPercentage}%
                          </span>
                        </div>
                        <div style={{ width: '100%', height: 8, backgroundColor: 'var(--surface-overlay)', borderRadius: 4, overflow: 'hidden' }}>
                          <div style={{ 
                            width: `${progressPercentage}%`, height: '100%', 
                            backgroundColor: process.isDelayed ? 'var(--status-danger-text)' : 'var(--status-onboarding-text)',
                            transition: 'width 0.3s ease'
                          }} />
                        </div>
                      </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, minWidth: 160 }}>
                      <Link href={`/clients/${process.client.id}/onboarding`} className="btn btn-secondary" style={{ width: '100%', justifyContent: 'space-between' }}>
                        Ver Processo
                        <ArrowRight size={14} />
                      </Link>
                      <Link href={`/clients/${process.client.id}`} className="btn btn-ghost" style={{ width: '100%', justifyContent: 'space-between', fontSize: 12 }}>
                        Visão 360 do Cliente
                      </Link>
                    </div>

                  </div>
                </div>
              )
            })
          )}
        </div>

      </div>
    </AppShell>
  )
}
