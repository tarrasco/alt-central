import type { RankingProfile, ScoreEvent } from '@/types'

export const MOCK_RANKING_PROFILES: RankingProfile[] = [
  {
    id: 'rank_lucas',
    userId: 'user_lucas_ceo',
    baseScore: 300,
    currentScore: 387,
    lastPlaceCount: 0,
    alertCount: 0,
    isOnTightrope: false,
  },
  {
    id: 'rank_marina',
    userId: 'user_marina_cs',
    baseScore: 300,
    currentScore: 362,
    lastPlaceCount: 0,
    alertCount: 0,
    isOnTightrope: false,
  },
  {
    id: 'rank_rafael',
    userId: 'user_rafael_editor',
    baseScore: 300,
    currentScore: 341,
    lastPlaceCount: 0,
    alertCount: 1,
    isOnTightrope: false,
  },
  {
    id: 'rank_julia',
    userId: 'user_julia_designer',
    baseScore: 300,
    currentScore: 318,
    lastPlaceCount: 1,
    alertCount: 2,
    isOnTightrope: false,
  },
  {
    id: 'rank_caio',
    userId: 'user_caio_traffic',
    baseScore: 300,
    currentScore: 295,
    lastPlaceCount: 2,
    alertCount: 3,
    isOnTightrope: false,
  },
  {
    id: 'rank_amanda',
    userId: 'user_amanda_cs',
    baseScore: 300,
    currentScore: 278,
    lastPlaceCount: 3,
    alertCount: 4,
    isOnTightrope: true,
  },
]

export const MOCK_SCORE_EVENTS: ScoreEvent[] = [
  {
    id: 'se_001',
    profileId: 'rank_lucas',
    periodId: 'period_mar_2026',
    type: 'BONUS',
    category: 'COMMERCIAL',
    points: 30,
    reason: 'Fechamento de novo cliente — Instituto Maia de Idiomas',
    appliedById: 'user_lucas_ceo',
    isReversed: false,
    createdAt: '2026-03-10T10:00:00Z',
  },
  {
    id: 'se_002',
    profileId: 'rank_marina',
    periodId: 'period_mar_2026',
    type: 'BONUS',
    category: 'OPERATIONAL',
    points: 20,
    reason: 'Zero atrasos no mês de março. Todas as demandas entregues no prazo.',
    appliedById: 'user_lucas_ceo',
    isReversed: false,
    createdAt: '2026-03-31T09:00:00Z',
  },
  {
    id: 'se_003',
    profileId: 'rank_amanda',
    periodId: 'period_mar_2026',
    type: 'PENALTY',
    category: 'PENALTY_MEDIUM',
    points: -20,
    reason: 'Atraso no envio de briefing — cliente FitPrime aguardou 5 dias além do prazo.',
    appliedById: 'user_lucas_ceo',
    isReversed: false,
    createdAt: '2026-03-22T14:00:00Z',
  },
  {
    id: 'se_004',
    profileId: 'rank_caio',
    periodId: 'period_mar_2026',
    type: 'PENALTY',
    category: 'PENALTY_MINOR',
    points: -10,
    reason: 'Relatório de tráfego entregue com 2 dias de atraso.',
    appliedById: 'user_lucas_ceo',
    isReversed: false,
    createdAt: '2026-03-18T11:00:00Z',
  },
  {
    id: 'se_005',
    profileId: 'rank_julia',
    periodId: 'period_mar_2026',
    type: 'BONUS',
    category: 'RECOGNITION',
    points: 15,
    reason: 'Reconhecimento pelo design da identidade visual do AutoCenter Premium.',
    appliedById: 'user_lucas_ceo',
    isReversed: false,
    createdAt: '2026-03-25T16:00:00Z',
  },
  {
    id: 'se_006',
    profileId: 'rank_rafael',
    periodId: 'period_fev_2026',
    type: 'BONUS',
    category: 'CLEAN_WEEK',
    points: 5,
    reason: 'Semana limpa — sem penalidades na semana do dia 17/02.',
    appliedById: 'user_lucas_ceo',
    isReversed: false,
    createdAt: '2026-02-21T09:00:00Z',
  },
  {
    id: 'se_007',
    profileId: 'rank_amanda',
    periodId: 'period_fev_2026',
    type: 'PENALTY',
    category: 'PENALTY_MAJOR',
    points: -30,
    reason: 'Divergência grave com cliente durante reunião de alinhamento.',
    appliedById: 'user_lucas_ceo',
    isReversed: false,
    createdAt: '2026-02-14T15:00:00Z',
  },
]

// Ranking ordenado por pontuação
export function getMockRankingLeaderboard() {
  return [...MOCK_RANKING_PROFILES].sort((a, b) => b.currentScore - a.currentScore)
    .map((profile, index) => ({ ...profile, rank: index + 1 }))
}

export function getMockRankingProfileByUserId(userId: string): RankingProfile | undefined {
  return MOCK_RANKING_PROFILES.find(p => p.userId === userId)
}

export function getMockScoreEventsByProfile(profileId: string): ScoreEvent[] {
  return MOCK_SCORE_EVENTS.filter(e => e.profileId === profileId)
}
