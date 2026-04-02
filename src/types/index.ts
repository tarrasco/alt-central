// Tipos centrais do sistema Alt Central
// Derivados do schema Prisma — usados em toda a aplicação

export type RoleType =
  | 'CEO'
  | 'MANAGER'
  | 'CS'
  | 'EDITOR'
  | 'DESIGNER'
  | 'TRAFFIC'
  | 'COPY_WRITER'
  | 'FINANCIAL'
  | 'INTERN'
  | 'CLIENT_PORTAL'

export type UserStatus = 'ACTIVE' | 'INACTIVE' | 'SUSPENDED'
export type EmploymentType = 'CLT' | 'PJ' | 'INTERN' | 'PARTNER'
export type Priority = 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT'
export type HealthScore = 'HEALTHY' | 'ATTENTION' | 'CRITICAL'
export type ClientStatus = 'ACTIVE' | 'INACTIVE' | 'ONBOARDING' | 'AT_RISK' | 'CHURNED' | 'PROSPECT'
export type ContractType = 'MONTHLY' | 'QUARTERLY' | 'ANNUAL' | 'PROJECT' | 'RETAINER'
export type ContractStatus = 'ACTIVE' | 'EXPIRING_SOON' | 'EXPIRED' | 'SUSPENDED' | 'CANCELLED' | 'NEGOTIATING'
export type OnboardingStatus = 'PENDING' | 'IN_PROGRESS' | 'BLOCKED' | 'COMPLETED' | 'CANCELLED'
export type TaskStatus = 'TODO' | 'IN_PROGRESS' | 'REVIEW' | 'DONE' | 'CANCELLED' | 'BLOCKED'
export type TaskType = 'OPERATIONAL' | 'ADMINISTRATIVE' | 'COMMERCIAL' | 'INTERNAL' | 'CLIENT_RELATED' | 'OTHER'
export type DemandArea = 'VIDEO' | 'DESIGN' | 'CAROUSEL' | 'COPY' | 'TRAFFIC' | 'LANDING_PAGE' | 'BRANDING' | 'IMPLEMENTATION' | 'REVIEW' | 'INTERNAL' | 'OTHER'
export type DemandType = 'NEW' | 'REVISION' | 'URGENT' | 'RECURRING' | 'EXTRA'
export type DemandStatus =
  | 'BACKLOG'
  | 'WAITING_MATERIAL'
  | 'READY_TO_PRODUCE'
  | 'IN_PRODUCTION'
  | 'INTERNAL_REVIEW'
  | 'WAITING_CLIENT_APPROVAL'
  | 'CLIENT_ADJUSTMENTS'
  | 'COMPLETED'
  | 'ARCHIVED'
  | 'BLOCKED'
export type ScoreEventType = 'BONUS' | 'PENALTY' | 'ADJUSTMENT' | 'REVERSAL'
export type ScoreCategory =
  | 'ATTENDANCE'
  | 'OPERATIONAL'
  | 'COMMERCIAL'
  | 'RECOGNITION'
  | 'PENALTY_MINOR'
  | 'PENALTY_MEDIUM'
  | 'PENALTY_MAJOR'
  | 'PENALTY_COMMERCIAL'
  | 'PENALTY_CEO'
  | 'CLEAN_WEEK'
  | 'EXTRAORDINARY'
export type ReviewStatus = 'PENDING' | 'UNDER_ANALYSIS' | 'APPROVED' | 'REJECTED' | 'CANCELLED'
export type AlertType = 'TIGHTROPE_WARNING' | 'LAST_PLACE_STREAK' | 'PERFORMANCE_REVIEW' | 'DISMISSAL_RISK'
export type MeetingStatus = 'SCHEDULED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED' | 'RESCHEDULED'
export type AnnouncementPriority = 'LOW' | 'NORMAL' | 'HIGH' | 'URGENT'
export type AnnouncementAudience = 'ALL' | 'CS' | 'PRODUCTION' | 'MANAGEMENT' | 'SPECIFIC'

// ============================================================
// ENTIDADES PRINCIPAIS
// ============================================================

export interface User {
  id: string
  email: string
  name: string
  avatarUrl?: string
  phone?: string
  roleType: RoleType
  employmentType: EmploymentType
  status: UserStatus
  birthDate?: string
  startDate?: string
  department?: string
  bio?: string
  createdAt: string
}

export interface Client {
  id: string
  name: string
  company?: string
  email?: string
  phone?: string
  website?: string
  origin?: string
  sector?: string
  status: ClientStatus
  healthScore: number
  healthStatus: HealthScore
  csId?: string
  managerId?: string
  startedAt?: string
  churnedAt?: string
  createdAt: string
}

export interface Contract {
  id: string
  clientId: string
  type: ContractType
  status: ContractStatus
  value: number
  startDate: string
  endDate?: string
  renewalDate?: string
  fileUrl?: string
  notes?: string
  monthlyQuota?: number
  remainingQuota?: number
  createdAt: string
}

export interface OnboardingProcess {
  id: string
  clientId: string
  status: OnboardingStatus
  responsibleId?: string
  deadline?: string
  startedAt?: string
  completedAt?: string
  notes?: string
  steps: OnboardingStep[]
  createdAt: string
}

export interface OnboardingStep {
  id: string
  onboardingId: string
  key: string
  title: string
  description?: string
  isRequired: boolean
  isCompleted: boolean
  responsibleId?: string
  completedAt?: string
  deadline?: string
  notes?: string
  order: number
}

export interface DemandRequest {
  id: string
  title: string
  description?: string
  area: DemandArea
  type: DemandType
  status: DemandStatus
  priority: Priority
  clientId: string
  requesterId: string
  assigneeId?: string
  dueDate?: string
  deliveredAt?: string
  consumesQuota: boolean
  quotaAmount?: number
  driveUrl?: string
  tags: string[]
  observations?: string
  reworkCount: number
  isDelayed: boolean
  createdAt: string
}

export interface Task {
  id: string
  title: string
  description?: string
  status: TaskStatus
  type: TaskType
  priority: Priority
  dueDate?: string
  completedAt?: string
  assigneeId?: string
  createdById: string
  clientId?: string
  department?: string
  tags: string[]
  createdAt: string
}

export interface Meeting {
  id: string
  title: string
  description?: string
  status: MeetingStatus
  scheduledAt: string
  durationMins?: number
  location?: string
  meetingUrl?: string
  clientId?: string
  organizerId: string
  agenda?: string
  decisions?: string
  nextSteps?: string
  participantIds: string[]
  createdAt: string
}

export interface Announcement {
  id: string
  title: string
  content: string
  priority: AnnouncementPriority
  audience: AnnouncementAudience
  authorId: string
  startsAt: string
  endsAt?: string
  isPinned: boolean
  isActive: boolean
  createdAt: string
}

export interface RankingProfile {
  id: string
  userId: string
  baseScore: number
  currentScore: number
  lastPlaceCount: number
  alertCount: number
  isOnTightrope: boolean
}

export interface ScoreEvent {
  id: string
  profileId: string
  periodId: string
  type: ScoreEventType
  category: ScoreCategory
  points: number
  reason: string
  appliedById: string
  isReversed: boolean
  createdAt: string
}

export interface AcademyCourse {
  id: string
  categoryId: string
  title: string
  slug: string
  description?: string
  thumbnail?: string
  durationMins: number
  isRequired: boolean
  isPublished: boolean
  targetRoles: RoleType[]
  order: number
  createdAt: string
}

// ============================================================
// TIPOS COMPOSTOS (com joins frequentes)
// ============================================================

export interface UserWithProfile extends User {
  rankingProfile?: RankingProfile & {
    rank?: number
  }
}

export interface ClientWithRelations extends Client {
  cs?: User
  manager?: User
  contract?: Contract
  onboarding?: OnboardingProcess
  contacts?: ClientContact[]
}

export interface ClientContact {
  id: string
  clientId: string
  name: string
  role?: string
  email?: string
  phone?: string
  isPrimary: boolean
  notes?: string
}

export interface DemandWithRelations extends DemandRequest {
  client?: Pick<Client, 'id' | 'name' | 'company'>
  requester?: Pick<User, 'id' | 'name' | 'avatarUrl'>
  assignee?: Pick<User, 'id' | 'name' | 'avatarUrl'>
}

// ============================================================
// TIPOS DE CONTEXTO / ESTADO
// ============================================================

export interface AuthSession {
  user: User
  permissions: ModulePermissions
}

export type ModuleKey =
  | 'clients'
  | 'contracts'
  | 'onboarding'
  | 'demands'
  | 'operation'
  | 'retention'
  | 'academy'
  | 'ranking'
  | 'tasks'
  | 'documents'
  | 'meetings'
  | 'announcements'
  | 'admin'
  | 'financial'

export type ActionKey = 'read' | 'write' | 'delete' | 'approve' | 'penalize' | 'admin'

export type ModulePermissions = Record<ModuleKey, Record<ActionKey, boolean>>

// ============================================================
// TIPOS DE UI
// ============================================================

export interface StatCardData {
  label: string
  value: string | number
  change?: number
  changeLabel?: string
  trend?: 'up' | 'down' | 'neutral'
  icon?: string
  color?: 'default' | 'success' | 'warning' | 'danger' | 'info'
}

export interface NavItem {
  key: string
  label: string
  href: string
  icon: string
  badge?: number | string
  module?: ModuleKey
  children?: NavItem[]
}

export interface BreadcrumbItem {
  label: string
  href?: string
}
