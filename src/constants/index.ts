import type {
  RoleType,
  ModuleKey,
  ActionKey,
  ModulePermissions,
  ClientStatus,
  ContractStatus,
  OnboardingStatus,
  DemandStatus,
  DemandArea,
  TaskStatus,
  Priority,
  HealthScore,
  ScoreCategory,
  AlertType,
} from '@/types'

// ============================================================
// LABELS PARA EXIBIÇÃO
// ============================================================

export const ROLE_LABELS: Record<RoleType, string> = {
  CEO: 'CEO',
  MANAGER: 'Gerente',
  CS: 'Customer Success',
  EDITOR: 'Editor',
  DESIGNER: 'Designer',
  TRAFFIC: 'Tráfego',
  COPY_WRITER: 'Copywriter',
  FINANCIAL: 'Financeiro',
  INTERN: 'Estagiário',
  CLIENT_PORTAL: 'Cliente',
}

export const CLIENT_STATUS_LABELS: Record<ClientStatus, string> = {
  ACTIVE: 'Ativo',
  INACTIVE: 'Inativo',
  ONBOARDING: 'Onboarding',
  AT_RISK: 'Em Risco',
  CHURNED: 'Churned',
  PROSPECT: 'Prospect',
}

export const CONTRACT_STATUS_LABELS: Record<ContractStatus, string> = {
  ACTIVE: 'Ativo',
  EXPIRING_SOON: 'Vencendo',
  EXPIRED: 'Expirado',
  SUSPENDED: 'Suspenso',
  CANCELLED: 'Cancelado',
  NEGOTIATING: 'Negociando',
}

export const ONBOARDING_STATUS_LABELS: Record<OnboardingStatus, string> = {
  PENDING: 'Pendente',
  IN_PROGRESS: 'Em progresso',
  BLOCKED: 'Travado',
  COMPLETED: 'Concluído',
  CANCELLED: 'Cancelado',
}

export const DEMAND_STATUS_LABELS: Record<DemandStatus, string> = {
  BACKLOG: 'Backlog',
  WAITING_MATERIAL: 'Aguardando Material',
  READY_TO_PRODUCE: 'Pronta p/ Produção',
  IN_PRODUCTION: 'Em Produção',
  INTERNAL_REVIEW: 'Revisão Interna',
  WAITING_CLIENT_APPROVAL: 'Aguardando Aprovação',
  CLIENT_ADJUSTMENTS: 'Ajustes do Cliente',
  COMPLETED: 'Concluída',
  ARCHIVED: 'Arquivada',
  BLOCKED: 'Travada',
}

export const DEMAND_AREA_LABELS: Record<DemandArea, string> = {
  VIDEO: 'Vídeo',
  DESIGN: 'Design',
  CAROUSEL: 'Carrossel',
  COPY: 'Copy',
  TRAFFIC: 'Tráfego',
  LANDING_PAGE: 'Landing Page',
  BRANDING: 'Branding',
  IMPLEMENTATION: 'Implementação',
  REVIEW: 'Revisão',
  INTERNAL: 'Interno',
  OTHER: 'Outro',
}

export const TASK_STATUS_LABELS: Record<TaskStatus, string> = {
  TODO: 'A Fazer',
  IN_PROGRESS: 'Em Progresso',
  REVIEW: 'Revisão',
  DONE: 'Concluída',
  CANCELLED: 'Cancelada',
  BLOCKED: 'Travada',
}

export const PRIORITY_LABELS: Record<Priority, string> = {
  LOW: 'Baixa',
  MEDIUM: 'Média',
  HIGH: 'Alta',
  URGENT: 'Urgente',
}

export const HEALTH_LABELS: Record<HealthScore, string> = {
  HEALTHY: 'Saudável',
  ATTENTION: 'Atenção',
  CRITICAL: 'Crítico',
}

export const SCORE_CATEGORY_LABELS: Record<ScoreCategory, string> = {
  ATTENDANCE: 'Presença',
  OPERATIONAL: 'Operacional',
  COMMERCIAL: 'Comercial',
  RECOGNITION: 'Reconhecimento',
  PENALTY_MINOR: 'Penalidade Leve',
  PENALTY_MEDIUM: 'Penalidade Média',
  PENALTY_MAJOR: 'Penalidade Grave',
  PENALTY_COMMERCIAL: 'Penalidade Comercial',
  PENALTY_CEO: 'Penalidade CEO',
  CLEAN_WEEK: 'Semana Limpa',
  EXTRAORDINARY: 'Extraordinário',
}

export const ALERT_TYPE_LABELS: Record<AlertType, string> = {
  TIGHTROPE_WARNING: 'Aviso Corda Bamba',
  LAST_PLACE_STREAK: 'Sequência em Último',
  PERFORMANCE_REVIEW: 'Revisão de Desempenho',
  DISMISSAL_RISK: 'Risco de Desligamento',
}

// ============================================================
// CORES POR STATUS (usadas em badges e indicadores)
// ============================================================

export const CLIENT_STATUS_COLORS: Record<ClientStatus, string> = {
  ACTIVE: 'status-active',
  INACTIVE: 'status-inactive',
  ONBOARDING: 'status-onboarding',
  AT_RISK: 'status-warning',
  CHURNED: 'status-danger',
  PROSPECT: 'status-info',
}

export const CONTRACT_STATUS_COLORS: Record<ContractStatus, string> = {
  ACTIVE: 'status-active',
  EXPIRING_SOON: 'status-warning',
  EXPIRED: 'status-danger',
  SUSPENDED: 'status-inactive',
  CANCELLED: 'status-danger',
  NEGOTIATING: 'status-info',
}

export const DEMAND_STATUS_COLORS: Record<DemandStatus, string> = {
  BACKLOG: 'status-inactive',
  WAITING_MATERIAL: 'status-warning',
  READY_TO_PRODUCE: 'status-info',
  IN_PRODUCTION: 'status-onboarding',
  INTERNAL_REVIEW: 'status-onboarding',
  WAITING_CLIENT_APPROVAL: 'status-warning',
  CLIENT_ADJUSTMENTS: 'status-danger',
  COMPLETED: 'status-active',
  ARCHIVED: 'status-inactive',
  BLOCKED: 'status-danger',
}

export const HEALTH_COLORS: Record<HealthScore, string> = {
  HEALTHY: 'status-active',
  ATTENTION: 'status-warning',
  CRITICAL: 'status-danger',
}

export const PRIORITY_COLORS: Record<Priority, string> = {
  LOW: 'status-inactive',
  MEDIUM: 'status-info',
  HIGH: 'status-warning',
  URGENT: 'status-danger',
}

// ============================================================
// PERMISSÕES POR PAPEL
// ============================================================

export const ROLE_PERMISSIONS: Record<RoleType, Partial<Record<ModuleKey, Partial<Record<ActionKey, boolean>>>>> = {
  CEO: {
    clients: { read: true, write: true, delete: true, approve: true, penalize: true, admin: true },
    contracts: { read: true, write: true, delete: true, approve: true, admin: true },
    onboarding: { read: true, write: true, delete: true, approve: true },
    demands: { read: true, write: true, delete: true, approve: true },
    operation: { read: true, write: true, delete: true },
    retention: { read: true, write: true },
    academy: { read: true, write: true, delete: true, admin: true },
    ranking: { read: true, write: true, delete: true, approve: true, penalize: true, admin: true },
    tasks: { read: true, write: true, delete: true },
    documents: { read: true, write: true, delete: true, admin: true },
    meetings: { read: true, write: true, delete: true },
    announcements: { read: true, write: true, delete: true, admin: true },
    admin: { read: true, write: true, delete: true, admin: true },
    financial: { read: true, write: true, admin: true },
  },
  MANAGER: {
    clients: { read: true, write: true, approve: true, penalize: true },
    contracts: { read: true, write: true, approve: true },
    onboarding: { read: true, write: true, approve: true },
    demands: { read: true, write: true, approve: true },
    operation: { read: true, write: true },
    retention: { read: true, write: true },
    academy: { read: true, write: true },
    ranking: { read: true, write: true, approve: true, penalize: true },
    tasks: { read: true, write: true },
    documents: { read: true, write: true },
    meetings: { read: true, write: true },
    announcements: { read: true, write: true },
    admin: { read: true },
    financial: { read: true, write: true },
  },
  CS: {
    clients: { read: true, write: true },
    contracts: { read: true },
    onboarding: { read: true, write: true },
    demands: { read: true, write: true },
    operation: { read: true, write: true },
    retention: { read: true, write: true },
    academy: { read: true },
    ranking: { read: true },
    tasks: { read: true, write: true },
    documents: { read: true },
    meetings: { read: true, write: true },
    announcements: { read: true },
    admin: {},
    financial: {},
  },
  EDITOR: {
    clients: { read: true },
    contracts: {},
    onboarding: { read: true },
    demands: { read: true, write: true },
    operation: {},
    retention: {},
    academy: { read: true },
    ranking: { read: true },
    tasks: { read: true, write: true },
    documents: { read: true },
    meetings: { read: true },
    announcements: { read: true },
    admin: {},
    financial: {},
  },
  DESIGNER: {
    clients: { read: true },
    contracts: {},
    onboarding: { read: true },
    demands: { read: true, write: true },
    operation: {},
    retention: {},
    academy: { read: true },
    ranking: { read: true },
    tasks: { read: true, write: true },
    documents: { read: true },
    meetings: { read: true },
    announcements: { read: true },
    admin: {},
    financial: {},
  },
  TRAFFIC: {
    clients: { read: true },
    contracts: {},
    onboarding: {},
    demands: { read: true, write: true },
    operation: {},
    retention: {},
    academy: { read: true },
    ranking: { read: true },
    tasks: { read: true, write: true },
    documents: { read: true },
    meetings: { read: true },
    announcements: { read: true },
    admin: {},
    financial: {},
  },
  COPY_WRITER: {
    clients: { read: true },
    contracts: {},
    onboarding: {},
    demands: { read: true, write: true },
    operation: {},
    retention: {},
    academy: { read: true },
    ranking: { read: true },
    tasks: { read: true, write: true },
    documents: { read: true },
    meetings: { read: true },
    announcements: { read: true },
    admin: {},
    financial: {},
  },
  FINANCIAL: {
    clients: { read: true },
    contracts: { read: true, write: true },
    onboarding: {},
    demands: {},
    operation: {},
    retention: { read: true },
    academy: { read: true },
    ranking: { read: true },
    tasks: { read: true },
    documents: { read: true },
    meetings: { read: true },
    announcements: { read: true },
    admin: {},
    financial: { read: true, write: true, admin: true },
  },
  INTERN: {
    clients: { read: true },
    contracts: {},
    onboarding: {},
    demands: { read: true },
    operation: {},
    retention: {},
    academy: { read: true },
    ranking: { read: true },
    tasks: { read: true, write: true },
    documents: { read: true },
    meetings: { read: true },
    announcements: { read: true },
    admin: {},
    financial: {},
  },
  CLIENT_PORTAL: {
    clients: {},
    contracts: {},
    onboarding: {},
    demands: {},
    operation: {},
    retention: {},
    academy: {},
    ranking: {},
    tasks: {},
    documents: {},
    meetings: {},
    announcements: {},
    admin: {},
    financial: {},
  },
}

// ============================================================
// ETAPAS PADRÃO DE ONBOARDING
// ============================================================

export const DEFAULT_ONBOARDING_STEPS = [
  { key: 'briefing_received', title: 'Briefing Recebido', order: 1, isRequired: true },
  { key: 'contract_signed', title: 'Contrato Assinado', order: 2, isRequired: true },
  { key: 'accesses_received', title: 'Acessos Recebidos', order: 3, isRequired: true },
  { key: 'assets_received', title: 'Materiais e Ativos Recebidos', order: 4, isRequired: true },
  { key: 'kickoff_scheduled', title: 'Kickoff Agendado', order: 5, isRequired: true },
  { key: 'kickoff_done', title: 'Kickoff Realizado', order: 6, isRequired: true },
  { key: 'first_delivery_planned', title: 'Primeira Entrega Planejada', order: 7, isRequired: true },
  { key: 'first_delivery_done', title: 'Primeira Entrega Realizada', order: 8, isRequired: false },
]

// ============================================================
// REGRAS DE RANKING
// ============================================================

export const RANKING_INITIAL_SCORE = 300
export const RANKING_LAST_PLACE_RESET_SCORE = 200
export const TIGHTROPE_CONSECUTIVE_THRESHOLD = 2   // 2 semanas consecutivas em último
export const TIGHTROPE_YEARLY_THRESHOLD = 3        // 3 vezes em 12 meses em último
export const TIGHTROPE_ALERTS_THRESHOLD = 5        // 5 alertas

export const PENALTY_CEO_POINTS = -100
export const CLEAN_WEEK_BONUS = 5

// ============================================================
// COLUNAS DO KANBAN DE DEMANDAS
// ============================================================

export const DEMAND_KANBAN_COLUMNS: { status: DemandStatus; label: string; color: string }[] = [
  { status: 'BACKLOG', label: 'Backlog', color: 'col-backlog' },
  { status: 'WAITING_MATERIAL', label: 'Aguardando Material', color: 'col-waiting' },
  { status: 'READY_TO_PRODUCE', label: 'Pronta p/ Produção', color: 'col-ready' },
  { status: 'IN_PRODUCTION', label: 'Em Produção', color: 'col-production' },
  { status: 'INTERNAL_REVIEW', label: 'Revisão Interna', color: 'col-review' },
  { status: 'WAITING_CLIENT_APPROVAL', label: 'Aguardando Aprovação', color: 'col-approval' },
  { status: 'CLIENT_ADJUSTMENTS', label: 'Ajustes do Cliente', color: 'col-adjustments' },
  { status: 'COMPLETED', label: 'Concluída', color: 'col-done' },
]
