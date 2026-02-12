import React, { Suspense, lazy } from 'react'
import { useAppStore } from './store/useAppStore'
import Shell from './components/layout/Shell'
import Login from './pages/Login'
import { Loader2, Clock } from 'lucide-react'

// Lazy load pages for performance (Frontend skill principle)
const Dashboard = lazy(() => import('./pages/Dashboard'))
const UserDashboard = lazy(() => import('./pages/UserDashboard'))

const LoadingFallback = () => (
    <div className="flex items-center justify-center min-h-[60vh]">
        <div className="flex flex-col items-center gap-4">
            <Loader2 className="w-10 h-10 text-primary animate-spin" />
            <p className="text-slate-400 font-bold text-sm animate-pulse tracking-widest uppercase">Loading Interface...</p>
        </div>
    </div>
)

const EmptyModule = ({ tab }: { tab: string }) => (
    <div className="flex flex-col items-center justify-center py-40 bg-white rounded-[40px] border border-slate-200 border-dashed animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="w-24 h-24 bg-slate-50 rounded-[32px] flex items-center justify-center mb-8 shadow-inner border border-slate-100">
            <Clock className="w-12 h-12 text-slate-300" />
        </div>
        <h2 className="text-3xl font-black text-slate-900 mb-3 tracking-tight">Component in Assembly</h2>
        <p className="text-slate-500 max-w-sm text-center font-medium leading-relaxed">
            Our engineers are currently wiring up the <span className="text-primary font-bold">{tab}</span> module.
            Check the roadmap for integration details.
        </p>
    </div>
)

const App: React.FC = () => {
    const { isAuthenticated, login, activeTab, viewMode } = useAppStore()

    if (!isAuthenticated) {
        return <Login onLogin={login} />
    }

    return (
        <Shell>
            <Suspense fallback={<LoadingFallback />}>
                {activeTab === 'dashboard' ? (
                    viewMode === 'admin' ? <Dashboard /> : <UserDashboard />
                ) : (
                    <EmptyModule tab={activeTab} />
                )}
            </Suspense>
        </Shell>
    )
}

export default App
