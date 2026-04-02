import type { ModuleKey, ActionKey, ModulePermissions, RoleType } from '@/types'
import { ROLE_PERMISSIONS } from '@/constants'

// ============================================================
// PERMISSION ENGINE
// Regra fundamental: permissões são verificadas aqui, nunca
// diretamente nos componentes. UI esconde, server action bloqueia.
// ============================================================

/**
 * Resolve as permissões completas de um papel, preenchendo
 * valores ausentes com false (deny by default).
 */
export function resolvePermissions(roleType: RoleType): ModulePermissions {
  const rolePerms = ROLE_PERMISSIONS[roleType] ?? {}
  const modules: ModuleKey[] = [
    'clients', 'contracts', 'onboarding', 'demands', 'operation',
    'retention', 'academy', 'ranking', 'tasks', 'documents',
    'meetings', 'announcements', 'admin', 'financial',
  ]
  const actions: ActionKey[] = ['read', 'write', 'delete', 'approve', 'penalize', 'admin']

  const result = {} as ModulePermissions
  for (const mod of modules) {
    result[mod] = {} as Record<ActionKey, boolean>
    for (const action of actions) {
      result[mod][action] = rolePerms[mod]?.[action] ?? false
    }
  }
  return result
}

/**
 * Verifica se um usuário tem permissão para executar uma ação em um módulo.
 * @returns boolean
 */
export function can(
  permissions: ModulePermissions,
  module: ModuleKey,
  action: ActionKey
): boolean {
  return permissions[module]?.[action] === true
}

/**
 * Verifica se o usuário tem permissão — lança erro se não tiver.
 * Usar em Server Actions e Route Handlers.
 */
export function canOrThrow(
  permissions: ModulePermissions,
  module: ModuleKey,
  action: ActionKey,
  message?: string
): void {
  if (!can(permissions, module, action)) {
    throw new Error(
      message ?? `Sem permissão para executar "${action}" em "${module}".`
    )
  }
}

/**
 * Verifica regra especial: ninguém pode aprovar a própria solicitação.
 */
export function canApproveOwn(submitterId: string, analystId: string): boolean {
  return submitterId !== analystId
}

/**
 * Apenas CEO pode aplicar penalidade CEO.
 */
export function canApplyCEOPenalty(roleType: RoleType): boolean {
  return roleType === 'CEO'
}

/**
 * Verifica se pode ver módulo na sidebar (ao menos leitura).
 */
export function canViewModule(permissions: ModulePermissions, module: ModuleKey): boolean {
  return can(permissions, module, 'read')
}
