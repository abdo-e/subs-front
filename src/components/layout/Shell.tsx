import React, { ReactNode } from 'react'
import {
    LayoutDashboard,
    Users,
    CreditCard,
    Bell,
    Settings,
    Activity,
    Zap,
    LogOut,
    ShieldCheck
} from 'lucide-react'
import { useAppStore } from '../../store/useAppStore'
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
}

interface ShellProps {
    children: ReactNode
}

const Shell: React.FC<ShellProps> = ({ children }) => {
    const { activeTab, setActiveTab, viewMode, setViewMode, logout, user } = useAppStore()

    const navItems = [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'subscriptions', label: 'Subscriptions', icon: Activity },
        { id: 'payments', label: 'Payments', icon: CreditCard },
        { id: 'analytics', label: 'Analytics', icon: Zap },
        { id: 'users', label: 'Users', icon: Users },
    ]

    return (
        <div className="min-h-screen bg-[#F8FAFC] flex font-sans">
            {/* Sidebar */}
            <aside className="w-72 bg-white border-r border-slate-200 h-screen sticky top-0 flex flex-col z-50">
                <div className="p-8">
                    <div className="flex items-center gap-3 mb-10">
                        <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20 scale-110">
                            <Zap className="w-6 h-6 text-white" />
                        </div>
                        <span className="text-2xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-br from-slate-900 via-slate-800 to-slate-500">
                            SubSmart
                        </span>
                    </div>

                    <nav className="space-y-1.5">
                        {navItems.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => setActiveTab(item.id)}
                                className={cn(
                                    "w-full flex items-center gap-3.5 px-4 py-3 rounded-2xl text-sm font-bold transition-all duration-300 group",
                                    activeTab === item.id
                                        ? "bg-primary text-white shadow-xl shadow-primary/20 translate-x-1"
                                        : "text-slate-500 hover:bg-slate-50 hover:text-slate-900 active:scale-95"
                                )}
                            >
                                <item.icon className={cn(
                                    "w-5 h-5 transition-transform duration-300",
                                    activeTab === item.id ? "scale-110" : "group-hover:scale-110 text-slate-400 group-hover:text-primary"
                                )} />
                                {item.label}
                            </button>
                        ))}
                    </nav>
                </div>

                <div className="mt-auto p-8 border-t border-slate-50">
                    <div className="space-y-2">
                        <button className="w-full flex items-center gap-3.5 px-4 py-3 rounded-2xl text-sm font-bold text-slate-500 hover:bg-slate-50 transition-all group">
                            <Settings className="w-5 h-5 text-slate-400 group-hover:animate-spin-slow group-hover:text-slate-600" />
                            Settings
                        </button>
                        <button
                            onClick={logout}
                            className="w-full flex items-center gap-3.5 px-4 py-3 rounded-2xl text-sm font-bold text-rose-500 hover:bg-rose-50 transition-all group active:scale-95"
                        >
                            <LogOut className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                            Logout
                        </button>
                    </div>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 flex flex-col min-h-screen">
                {/* Modern Header */}
                <header className="h-24 bg-white/70 backdrop-blur-xl border-b border-slate-200/50 px-10 flex items-center justify-between sticky top-0 z-40">
                    <div className="flex items-center gap-10">
                        <div>
                            <h1 className="text-2xl font-black text-slate-900 capitalize tracking-tight">{activeTab}</h1>
                            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">Welcome back to SubSmart</p>
                        </div>

                        {/* View Mode Switcher */}
                        <div className="bg-slate-100/80 p-1.5 rounded-2xl flex items-center gap-1.5 shadow-inner backdrop-blur-sm border border-slate-200/30">
                            <button
                                onClick={() => setViewMode('admin')}
                                className={cn(
                                    "px-5 py-2 text-xs font-black rounded-xl transition-all flex items-center gap-2",
                                    viewMode === 'admin'
                                        ? "bg-white text-primary shadow-xl shadow-slate-200 border border-slate-100"
                                        : "text-slate-500 hover:text-slate-800 hover:bg-white/40"
                                )}
                            >
                                <ShieldCheck className="w-4 h-4" />
                                ADMIN PANEL
                            </button>
                            <button
                                onClick={() => setViewMode('user')}
                                className={cn(
                                    "px-5 py-2 text-xs font-black rounded-xl transition-all flex items-center gap-2",
                                    viewMode === 'user'
                                        ? "bg-white text-primary shadow-xl shadow-slate-200 border border-slate-100"
                                        : "text-slate-500 hover:text-slate-800 hover:bg-white/40"
                                )}
                            >
                                <Users className="w-4 h-4" />
                                USER VIEW
                            </button>
                        </div>
                    </div>

                    <div className="flex items-center gap-6">
                        <button className="p-3 text-slate-400 hover:bg-slate-50 hover:text-primary rounded-2xl transition-all relative group shadow-sm border border-slate-100">
                            <Bell className="w-5 h-5 group-hover:shake" />
                            <span className="absolute top-3 right-3 w-2.5 h-2.5 bg-rose-500 rounded-full border-2 border-white animate-pulse"></span>
                        </button>

                        <div className="w-px h-10 bg-slate-200/60"></div>

                        <div className="flex items-center gap-4 pl-2">
                            <div className="text-right hidden xl:block">
                                <p className="text-sm font-black text-slate-900 leading-tight">{user?.name || 'Loading...'}</p>
                                <div className="flex items-center justify-end gap-1.5 mt-0.5">
                                    <div className={cn("w-1.5 h-1.5 rounded-full", viewMode === 'admin' ? "bg-amber-400" : "bg-emerald-400")}></div>
                                    <p className="text-[9px] text-slate-400 font-black uppercase tracking-[0.15em]">{user?.role || 'User'}</p>
                                </div>
                            </div>
                            <div className="w-12 h-12 rounded-2xl bg-slate-100 overflow-hidden ring-4 ring-white shadow-2xl border border-slate-200 transition-transform hover:scale-110 cursor-pointer">
                                <img src={user?.avatar} alt="Profile" className="w-full h-full object-cover" />
                            </div>
                        </div>
                    </div>
                </header>

                {/* View Content with Suspense Wrapper */}
                <div className="p-10 pb-20 flex-1 bg-gradient-to-b from-slate-50/50 to-white">
                    <div className="max-w-[1600px] mx-auto">
                        {children}
                    </div>
                </div>
            </main>
        </div>
    )
}

export default Shell
