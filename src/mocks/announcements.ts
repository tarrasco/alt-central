import type { Announcement, Meeting } from '@/types'

export const MOCK_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'announce_001',
    title: '🚀 Novo cliente onboard: Instituto Maia de Idiomas',
    content: 'Pessoal, temos um novo cliente na casa! O Instituto Maia de Idiomas começa o onboarding esta semana. Amanda será a CS responsável. Bem-vindos, Roberto e equipe!',
    priority: 'HIGH',
    audience: 'ALL',
    authorId: 'user_lucas_ceo',
    startsAt: '2026-03-10T08:00:00Z',
    isPinned: true,
    isActive: true,
    createdAt: '2026-03-10T07:50:00Z',
  },
  {
    id: 'announce_002',
    title: '⚠️ Meta Business Suite — instabilidade na plataforma',
    content: 'A Meta está com instabilidade no Business Suite desde hoje às 9h. Aguardando normalização. Não subam novos anúncios até segunda avaliação. Caio está monitorando.',
    priority: 'URGENT',
    audience: 'PRODUCTION',
    authorId: 'user_lucas_ceo',
    startsAt: '2026-04-02T09:30:00Z',
    endsAt: '2026-04-03T09:30:00Z',
    isPinned: true,
    isActive: true,
    createdAt: '2026-04-02T09:25:00Z',
  },
  {
    id: 'announce_003',
    title: '📋 Reunião geral da equipe — Sexta, 04/04',
    content: 'Reunião mensal da equipe na sexta-feira (04/04) às 10h via Google Meet. Pauta: resultados de março, planejamento de abril, reconhecimentos e pontos de atenção. Presença obrigatória.',
    priority: 'HIGH',
    audience: 'ALL',
    authorId: 'user_lucas_ceo',
    startsAt: '2026-04-02T00:00:00Z',
    endsAt: '2026-04-04T12:00:00Z',
    isPinned: false,
    isActive: true,
    createdAt: '2026-04-02T00:00:00Z',
  },
  {
    id: 'announce_004',
    title: '🎉 Parabéns, Marina! — Top CS do mês de março',
    content: 'Marina fechou março com NPS 9.8 na carteira e zero pendências críticas. Um exemplo de excelência em customer success. Reconhecimento formal na reunião de sexta.',
    priority: 'NORMAL',
    audience: 'ALL',
    authorId: 'user_lucas_ceo',
    startsAt: '2026-04-01T00:00:00Z',
    isPinned: false,
    isActive: true,
    createdAt: '2026-04-01T08:00:00Z',
  },
  {
    id: 'announce_005',
    title: '📌 Lembrete: Atualização de timesheet até amanhã',
    content: 'Todos precisam atualizar o timesheet da semana até amanhã às 18h. Quem não atualizar terá desconto na pontuação de presença da semana.',
    priority: 'NORMAL',
    audience: 'ALL',
    authorId: 'user_lucas_ceo',
    startsAt: '2026-04-02T00:00:00Z',
    endsAt: '2026-04-03T18:00:00Z',
    isPinned: false,
    isActive: true,
    createdAt: '2026-04-02T08:00:00Z',
  },
]

export const MOCK_MEETINGS: Meeting[] = [
  {
    id: 'meeting_001',
    title: 'Alinhamento Mensal — Natura Estética',
    description: 'Revisão de resultados de março e planejamento de abril.',
    status: 'SCHEDULED',
    scheduledAt: '2026-04-04T14:00:00Z',
    durationMins: 60,
    location: 'Google Meet',
    meetingUrl: 'https://meet.google.com/mock-001',
    clientId: 'client_natura',
    organizerId: 'user_marina_cs',
    agenda: '1. Resultados de março\n2. Pauta de abril\n3. Novas ações',
    participantIds: ['user_marina_cs', 'user_lucas_ceo'],
    createdAt: '2026-04-01T10:00:00Z',
  },
  {
    id: 'meeting_002',
    title: 'Kick-off — Instituto Maia de Idiomas',
    description: 'Reunião de kick-off com o novo cliente.',
    status: 'SCHEDULED',
    scheduledAt: '2026-04-03T10:00:00Z',
    durationMins: 90,
    location: 'Google Meet',
    meetingUrl: 'https://meet.google.com/mock-002',
    clientId: 'client_escola',
    organizerId: 'user_amanda_cs',
    agenda: '1. Apresentação da equipe\n2. Expectativas do cliente\n3. Cronograma de onboarding\n4. Próximos passos',
    participantIds: ['user_amanda_cs', 'user_lucas_ceo'],
    createdAt: '2026-04-01T09:00:00Z',
  },
  {
    id: 'meeting_003',
    title: 'Revisão estratégica — FitPrime Academia',
    description: 'Reunião urgente para avaliar saúde da conta e risco de churn.',
    status: 'SCHEDULED',
    scheduledAt: '2026-04-03T15:00:00Z',
    durationMins: 45,
    location: 'Google Meet',
    meetingUrl: 'https://meet.google.com/mock-003',
    clientId: 'client_fitprime',
    organizerId: 'user_lucas_ceo',
    agenda: '1. Estado atual da conta\n2. Pendências abertas\n3. Plano de recuperação',
    participantIds: ['user_lucas_ceo', 'user_amanda_cs'],
    createdAt: '2026-04-02T08:00:00Z',
  },
  {
    id: 'meeting_004',
    title: 'Reunião Geral da Equipe — Abril 2026',
    description: 'Reunião mensal interna com toda a equipe.',
    status: 'SCHEDULED',
    scheduledAt: '2026-04-04T10:00:00Z',
    durationMins: 90,
    location: 'Google Meet',
    meetingUrl: 'https://meet.google.com/mock-004',
    organizerId: 'user_lucas_ceo',
    agenda: '1. Resultados de março\n2. Reconhecimentos\n3. Planejamento de abril\n4. Pontos de atenção\n5. Ranking',
    participantIds: ['user_lucas_ceo', 'user_marina_cs', 'user_rafael_editor', 'user_julia_designer', 'user_caio_traffic', 'user_amanda_cs'],
    createdAt: '2026-04-01T08:00:00Z',
  },
  {
    id: 'meeting_005',
    title: 'Feedback LP — Fonseca & Associados',
    description: 'Revisão das correções solicitadas na landing page.',
    status: 'COMPLETED',
    scheduledAt: '2026-04-01T11:00:00Z',
    durationMins: 30,
    location: 'Google Meet',
    meetingUrl: 'https://meet.google.com/mock-005',
    clientId: 'client_legaltech',
    organizerId: 'user_marina_cs',
    decisions: 'Cliente aprovando a segunda versão com ajustes mínimos na paleta. Prazo final: 07/04.',
    nextSteps: 'Júlia finaliza versão com ajuste de cor. Marina envia para aprovação final.',
    participantIds: ['user_marina_cs', 'user_julia_designer'],
    createdAt: '2026-03-31T16:00:00Z',
  },
]

// Aniversariantes do mês (baseado em birthDate dos users)
export function getMockBirthdaysThisMonth(): { userId: string; name: string; birthDate: string; daysUntil: number }[] {
  const today = new Date()
  const currentMonth = today.getMonth()

  return [
    { userId: 'user_lucas_ceo', name: 'Lucas Tarrasco', birthDate: '1990-03-15', daysUntil: -18 },
  ].filter(b => {
    const date = new Date(b.birthDate)
    return date.getMonth() === currentMonth
  })
}

export function getMockUpcomingMeetings(): Meeting[] {
  const now = new Date()
  return MOCK_MEETINGS
    .filter(m => new Date(m.scheduledAt) >= now && m.status === 'SCHEDULED')
    .sort((a, b) => new Date(a.scheduledAt).getTime() - new Date(b.scheduledAt).getTime())
}

export function getMockActiveAnnouncements(): Announcement[] {
  const now = new Date()
  return MOCK_ANNOUNCEMENTS.filter(a => {
    if (!a.isActive) return false
    if (new Date(a.startsAt) > now) return false
    if (a.endsAt && new Date(a.endsAt) < now) return false
    return true
  }).sort((a, b) => {
    if (a.isPinned !== b.isPinned) return a.isPinned ? -1 : 1
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  })
}
