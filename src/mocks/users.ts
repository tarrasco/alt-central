import type { User } from '@/types'

// 6 colaboradores com papéis distintos e dados realistas
// Estes mocks são a referência de ID para todos os outros mocks

export const MOCK_USERS: User[] = [
  {
    id: 'user_lucas_ceo',
    email: 'lucas@altcg.com.br',
    name: 'Lucas Tarrasco',
    avatarUrl: undefined,
    phone: '(11) 99999-0001',
    roleType: 'CEO',
    employmentType: 'PJ',
    status: 'ACTIVE',
    birthDate: '1990-03-15',
    startDate: '2020-01-10',
    department: 'Diretoria',
    bio: 'Fundador da Alt Central. Estratégia, cultura e crescimento.',
    createdAt: '2020-01-10T08:00:00Z',
  },
  {
    id: 'user_marina_cs',
    email: 'marina@altcg.com.br',
    name: 'Marina Oliveira',
    avatarUrl: undefined,
    phone: '(11) 99999-0002',
    roleType: 'CS',
    employmentType: 'CLT',
    status: 'ACTIVE',
    birthDate: '1995-07-22',
    startDate: '2021-03-01',
    department: 'Customer Success',
    bio: 'CS Sênior. Cuida da carteira principal da agência.',
    createdAt: '2021-03-01T08:00:00Z',
  },
  {
    id: 'user_rafael_editor',
    email: 'rafael@altcg.com.br',
    name: 'Rafael Mendes',
    avatarUrl: undefined,
    phone: '(11) 99999-0003',
    roleType: 'EDITOR',
    employmentType: 'PJ',
    status: 'ACTIVE',
    birthDate: '1998-11-08',
    startDate: '2022-06-15',
    department: 'Produção',
    bio: 'Editor de vídeo sênior. Especialista em reels e vídeos longos.',
    createdAt: '2022-06-15T08:00:00Z',
  },
  {
    id: 'user_julia_designer',
    email: 'julia@altcg.com.br',
    name: 'Júlia Santos',
    avatarUrl: undefined,
    phone: '(11) 99999-0004',
    roleType: 'DESIGNER',
    employmentType: 'CLT',
    status: 'ACTIVE',
    birthDate: '1997-04-30',
    startDate: '2022-01-05',
    department: 'Produção',
    bio: 'Designer plena. Identidade visual e conteúdo para redes sociais.',
    createdAt: '2022-01-05T08:00:00Z',
  },
  {
    id: 'user_caio_traffic',
    email: 'caio@altcg.com.br',
    name: 'Caio Ferreira',
    avatarUrl: undefined,
    phone: '(11) 99999-0005',
    roleType: 'TRAFFIC',
    employmentType: 'PJ',
    status: 'ACTIVE',
    birthDate: '1993-09-14',
    startDate: '2023-02-01',
    department: 'Tráfego',
    bio: 'Especialista em tráfego pago. Meta Ads e Google Ads.',
    createdAt: '2023-02-01T08:00:00Z',
  },
  {
    id: 'user_amanda_cs',
    email: 'amanda@altcg.com.br',
    name: 'Amanda Costa',
    avatarUrl: undefined,
    phone: '(11) 99999-0006',
    roleType: 'CS',
    employmentType: 'CLT',
    status: 'ACTIVE',
    birthDate: '1999-12-01',
    startDate: '2023-08-14',
    department: 'Customer Success',
    bio: 'CS Plena. Foco em onboarding e retenção.',
    createdAt: '2023-08-14T08:00:00Z',
  },
]

export function getMockUserById(id: string): User | undefined {
  return MOCK_USERS.find(u => u.id === id)
}

export function getMockUsersByRole(roleType: string): User[] {
  return MOCK_USERS.filter(u => u.roleType === roleType)
}
