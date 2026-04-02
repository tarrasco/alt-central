'use client'

import { useState } from 'react'
import { Search, Bell, ChevronDown, LogOut, User, Settings, RefreshCw } from 'lucide-react'
import { useAuth } from '@/lib/auth/context'
import { MOCK_USERS } from '@/mocks/users'
import { ROLE_LABELS } from '@/constants'

export function Topbar() {
  const { session, logout, switchUser } = useAuth()
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const [switcherOpen, setSwitcherOpen] = useState(false)

  const user = session?.user

  return (
    <header style={{
      position: 'fixed',
      top: 0,
      left: 'var(--sidebar-width)',
      right: 0,
      height: 'var(--topbar-height)',
      backgroundColor: 'rgba(9, 9, 11, 0.85)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid var(--surface-border)',
      display: 'flex',
      alignItems: 'center',
      padding: '0 24px',
      gap: 16,
      zIndex: 30,
    }}>
      {/* Search */}
      <div style={{
        flex: 1,
        maxWidth: 420,
        position: 'relative',
      }}>
        <Search
          size={14}
          style={{
            position: 'absolute',
            left: 10,
            top: '50%',
            transform: 'translateY(-50%)',
            color: 'var(--text-tertiary)',
          }}
        />
        <input
          type="text"
          placeholder="Buscar clientes, demandas, tarefas... (⌘K)"
          className="input"
          style={{
            paddingLeft: 32,
            fontSize: 13,
            height: 36,
            backgroundColor: 'var(--surface-card)',
          }}
        />
      </div>

      <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8 }}>
        {/* Notifications */}
        <button
          className="btn btn-ghost btn-icon"
          style={{ position: 'relative', color: 'var(--text-secondary)' }}
          title="Notificações"
        >
          <Bell size={16} />
          <span style={{
            position: 'absolute',
            top: 6,
            right: 6,
            width: 7,
            height: 7,
            backgroundColor: '#ef4444',
            borderRadius: '50%',
            border: '2px solid var(--surface-bg)',
          }} />
        </button>

        {/* Dev: Switch user (remove in prod) */}
        <div style={{ position: 'relative' }}>
          <button
            className="btn btn-ghost btn-sm"
            onClick={() => setSwitcherOpen(!switcherOpen)}
            style={{
              color: 'var(--text-tertiary)',
              fontSize: 11,
              gap: 4,
              padding: '4px 8px',
              border: '1px dashed var(--surface-overlay)',
            }}
            title="Trocar usuário (dev)"
          >
            <RefreshCw size={11} />
            Dev
          </button>

          {switcherOpen && (
            <div style={{
              position: 'absolute',
              top: 'calc(100% + 8px)',
              right: 0,
              backgroundColor: 'var(--surface-elevated)',
              border: '1px solid var(--surface-border)',
              borderRadius: 8,
              padding: 4,
              minWidth: 200,
              zIndex: 100,
              boxShadow: 'var(--shadow-elevated)',
            }}>
              {MOCK_USERS.map(u => (
                <button
                  key={u.id}
                  onClick={() => {
                    switchUser(u.id)
                    setSwitcherOpen(false)
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    width: '100%',
                    padding: '7px 10px',
                    borderRadius: 5,
                    border: 'none',
                    backgroundColor: session?.user.id === u.id ? 'var(--interactive-primary-subtle)' : 'transparent',
                    color: session?.user.id === u.id ? 'var(--interactive-primary)' : 'var(--text-secondary)',
                    cursor: 'pointer',
                    textAlign: 'left',
                    fontSize: 12,
                  }}
                >
                  <span style={{
                    width: 24,
                    height: 24,
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, var(--brand-600), var(--brand-700))',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 9,
                    fontWeight: 700,
                    color: 'white',
                    flexShrink: 0,
                  }}>
                    {u.name.split(' ').map(n => n[0]).slice(0, 2).join('')}
                  </span>
                  <div>
                    <div style={{ fontWeight: 500, color: 'var(--text-primary)', fontSize: 12 }}>{u.name.split(' ')[0]}</div>
                    <div style={{ fontSize: 10, color: 'var(--text-tertiary)' }}>{ROLE_LABELS[u.roleType]}</div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* User menu */}
        {user && (
          <div style={{ position: 'relative' }}>
            <button
              onClick={() => setUserMenuOpen(!userMenuOpen)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '5px 8px 5px 5px',
                borderRadius: 8,
                border: '1px solid var(--surface-border)',
                backgroundColor: 'var(--surface-card)',
                cursor: 'pointer',
                color: 'var(--text-primary)',
                transition: 'border-color 120ms',
              }}
            >
              <div
                className="avatar avatar-sm"
                style={{ flexShrink: 0 }}
              >
                {user.name.split(' ').map(n => n[0]).slice(0, 2).join('')}
              </div>
              <div style={{ textAlign: 'left', lineHeight: 1.2 }}>
                <div style={{ fontSize: 12, fontWeight: 600 }}>{user.name.split(' ')[0]}</div>
                <div style={{ fontSize: 10, color: 'var(--text-tertiary)' }}>{ROLE_LABELS[user.roleType]}</div>
              </div>
              <ChevronDown size={12} style={{ color: 'var(--text-tertiary)', marginLeft: 2 }} />
            </button>

            {userMenuOpen && (
              <div style={{
                position: 'absolute',
                top: 'calc(100% + 8px)',
                right: 0,
                backgroundColor: 'var(--surface-elevated)',
                border: '1px solid var(--surface-border)',
                borderRadius: 8,
                padding: 4,
                minWidth: 180,
                zIndex: 100,
                boxShadow: 'var(--shadow-elevated)',
              }}>
                <button
                  className="btn btn-ghost"
                  style={{ width: '100%', justifyContent: 'flex-start', fontSize: 13, padding: '7px 10px' }}
                  onClick={() => setUserMenuOpen(false)}
                >
                  <User size={13} />
                  Meu perfil
                </button>
                <button
                  className="btn btn-ghost"
                  style={{ width: '100%', justifyContent: 'flex-start', fontSize: 13, padding: '7px 10px' }}
                  onClick={() => setUserMenuOpen(false)}
                >
                  <Settings size={13} />
                  Preferências
                </button>
                <div style={{ height: 1, backgroundColor: 'var(--surface-border)', margin: '4px 0' }} />
                <button
                  className="btn btn-ghost"
                  style={{
                    width: '100%',
                    justifyContent: 'flex-start',
                    fontSize: 13,
                    padding: '7px 10px',
                    color: 'var(--status-danger-text)',
                  }}
                  onClick={() => {
                    logout()
                    setUserMenuOpen(false)
                  }}
                >
                  <LogOut size={13} />
                  Sair
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  )
}
