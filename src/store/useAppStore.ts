import { create } from 'zustand'

interface AppState {
    isAuthenticated: boolean
    viewMode: 'admin' | 'user'
    activeTab: string
    user: {
        name: string
        role: string
        avatar: string
    } | null

    // Actions
    login: (email: string) => void
    logout: () => void
    setViewMode: (mode: 'admin' | 'user') => void
    setActiveTab: (tab: string) => void
}

export const useAppStore = create<AppState>((set) => ({
    isAuthenticated: false,
    viewMode: 'admin',
    activeTab: 'dashboard',
    user: null,

    login: (email: string) => {
        const isAdmin = email.includes('admin')
        set({
            isAuthenticated: true,
            viewMode: isAdmin ? 'admin' : 'user',
            user: {
                name: isAdmin ? 'Abdo Admin' : 'Abdo User',
                role: isAdmin ? 'System Admin' : 'Premium Member',
                avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${isAdmin ? 'Felix' : 'Abdo'}`
            }
        })
    },

    logout: () => set({
        isAuthenticated: false,
        user: null,
        activeTab: 'dashboard'
    }),

    setViewMode: (mode) => set({ viewMode: mode }),

    setActiveTab: (tab) => set({ activeTab: tab })
}))
