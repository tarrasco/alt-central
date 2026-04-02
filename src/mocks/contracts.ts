import type { Contract } from '@/types'

export const MOCK_CONTRACTS: Contract[] = [
  {
    id: 'contract_natura',
    clientId: 'client_natura',
    type: 'MONTHLY',
    status: 'ACTIVE',
    value: 4800,
    startDate: '2023-04-01T00:00:00Z',
    endDate: '2026-04-01T00:00:00Z',
    renewalDate: '2026-03-01T00:00:00Z',
    monthlyQuota: 4800,
    remainingQuota: 2100,
    notes: 'Contrato mensal — 8 reels + 12 stories + 1 carrossel/semana',
    createdAt: '2023-03-28T00:00:00Z',
  },
  {
    id: 'contract_legaltech',
    clientId: 'client_legaltech',
    type: 'MONTHLY',
    status: 'EXPIRING_SOON',
    value: 3200,
    startDate: '2023-09-01T00:00:00Z',
    endDate: '2026-04-30T00:00:00Z',
    renewalDate: '2026-04-01T00:00:00Z',
    monthlyQuota: 3200,
    remainingQuota: 800,
    notes: 'Vence em 28 dias. Necessita renovação.',
    createdAt: '2023-08-28T00:00:00Z',
  },
  {
    id: 'contract_fitprime',
    clientId: 'client_fitprime',
    type: 'MONTHLY',
    status: 'ACTIVE',
    value: 2500,
    startDate: '2024-01-15T00:00:00Z',
    endDate: '2026-07-15T00:00:00Z',
    monthlyQuota: 2500,
    remainingQuota: 300,
    notes: 'Cliente com baixo engajamento. Risco de cancelamento.',
    createdAt: '2024-01-10T00:00:00Z',
  },
  {
    id: 'contract_construtora',
    clientId: 'client_construtora',
    type: 'ANNUAL',
    status: 'ACTIVE',
    value: 7500,
    startDate: '2022-11-01T00:00:00Z',
    endDate: '2026-11-01T00:00:00Z',
    renewalDate: '2026-10-01T00:00:00Z',
    monthlyQuota: 7500,
    remainingQuota: 3800,
    notes: 'Contrato anual. Escopo ampliado em jan/2025.',
    createdAt: '2022-10-25T00:00:00Z',
  },
  {
    id: 'contract_clinica_pele',
    clientId: 'client_clinica_pele',
    type: 'MONTHLY',
    status: 'ACTIVE',
    value: 3500,
    startDate: '2026-02-01T00:00:00Z',
    endDate: '2027-02-01T00:00:00Z',
    monthlyQuota: 3500,
    remainingQuota: 3200,
    notes: 'Novo cliente — em onboarding.',
    createdAt: '2026-01-28T00:00:00Z',
  },
  {
    id: 'contract_auto_center',
    clientId: 'client_auto_center',
    type: 'MONTHLY',
    status: 'ACTIVE',
    value: 4200,
    startDate: '2024-05-01T00:00:00Z',
    endDate: '2026-05-01T00:00:00Z',
    renewalDate: '2026-04-15T00:00:00Z',
    monthlyQuota: 4200,
    remainingQuota: 1900,
    notes: 'Contrato com tráfego pago incluso.',
    createdAt: '2024-04-25T00:00:00Z',
  },
  {
    id: 'contract_consultoria_rh',
    clientId: 'client_consultoria_rh',
    type: 'MONTHLY',
    status: 'ACTIVE',
    value: 3800,
    startDate: '2023-06-01T00:00:00Z',
    endDate: '2026-06-01T00:00:00Z',
    monthlyQuota: 3800,
    remainingQuota: 2200,
    notes: 'Melhor NPS da carteira. Renovação garantida.',
    createdAt: '2023-05-28T00:00:00Z',
  },
  {
    id: 'contract_psico',
    clientId: 'client_psico',
    type: 'MONTHLY',
    status: 'ACTIVE',
    value: 2800,
    startDate: '2025-03-01T00:00:00Z',
    endDate: '2026-09-01T00:00:00Z',
    monthlyQuota: 2800,
    remainingQuota: 1400,
    notes: 'Contrato focado em conteúdo orgânico e copy.',
    createdAt: '2025-02-25T00:00:00Z',
  },
]

export function getMockContractByClientId(clientId: string): Contract | undefined {
  return MOCK_CONTRACTS.find(c => c.clientId === clientId)
}

export function getMockContractsByStatus(status: string): Contract[] {
  return MOCK_CONTRACTS.filter(c => c.status === status)
}

export function getMockExpiringContracts(): Contract[] {
  const soon = new Date()
  soon.setDate(soon.getDate() + 45)
  return MOCK_CONTRACTS.filter(c => {
    if (!c.endDate) return false
    return new Date(c.endDate) <= soon && c.status !== 'EXPIRED' && c.status !== 'CANCELLED'
  })
}
