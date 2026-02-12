import React, { useState } from 'react'
import {
    Mail,
    Lock,
    ArrowRight,
    AlertCircle,
    Loader2,
    ShieldCheck,
    Zap,
    Eye,
    EyeOff,
    ChevronRight,
    Fingerprint,
    Globe,
    ArrowUpRight,
    Info
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
}

interface LoginProps {
    onLogin: (email: string) => void
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [showPassword, setShowPassword] = useState(false)

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault()
        setError(null)

        if (!email || !password) {
            setError('System requires valid identification to initiate access.')
            return
        }

        setIsLoading(true)

        try {
            await new Promise(resolve => setTimeout(resolve, 2000))
            onLogin(email)
        } catch (err) {
            setError('Security mismatch detected. Access denied.')
            setIsLoading(false)
        }
    }

    return (
        <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-4 sm:p-8 relative selection:bg-blue-100 selection:text-blue-900">
            {/* Visual Validator: High-Contrast Light Background */}
            <div className="light-mesh-container">
                <div className="light-mesh-blob lblob-1"></div>
                <div className="light-mesh-blob lblob-2"></div>
                <div className="absolute inset-0 bg-grid-blue opacity-50"></div>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 30, scale: 0.99 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.8, ease: "circOut" }}
                className="w-full max-w-[1000px] grid grid-cols-1 lg:grid-cols-12 rounded-[40px] overflow-hidden bg-white border border-slate-200 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] relative z-10"
            >
                {/* Visual Section (Left) - 5 Cols */}
                <div className="hidden lg:flex lg:col-span-5 flex-col justify-between p-14 relative overflow-hidden bg-blue-50/40">
                    <div className="relative z-10">
                        <div className="flex items-center gap-3 mb-10">
                            <div className="w-10 h-10 bg-[#2563EB] rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30">
                                <Zap className="w-6 h-6 text-white" />
                            </div>
                            <span className="text-2xl font-black text-slate-900 tracking-tighter">SubSmart</span>
                        </div>

                        <h2 className="text-4xl font-black text-slate-900 leading-[1.1] mb-8 tracking-tighter">
                            Manage Your <br />
                            <span className="text-blue-600">Subscriptions</span> <br />
                            with Precision.
                        </h2>

                        <p className="text-slate-500 text-lg font-medium leading-relaxed max-w-[280px]">
                            Centralize, automate, and optimize your recurring costs in one hub.
                        </p>
                    </div>

                    <div className="relative z-10 space-y-6">
                        <div className="flex items-center gap-4 p-4.5 rounded-2xl bg-white border border-slate-200/60 shadow-sm transition-transform hover:-translate-y-1">
                            <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
                                <ShieldCheck className="w-5 h-5 text-blue-600" />
                            </div>
                            <div>
                                <p className="text-xs font-black text-slate-900 uppercase tracking-widest leading-none">Enterprise Ready</p>
                                <p className="text-[10px] text-slate-400 font-bold mt-1">AES-256 Bit Data Protection</p>
                            </div>
                        </div>

                        <div className="flex items-center justify-between text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-2">
                            <span>V 1.0.42</span>
                            <div className="flex gap-2 items-center">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                                <span>Status: Secure</span>
                            </div>
                        </div>
                    </div>

                    {/* Decorative Elements */}
                    <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-blue-100/50 rounded-full blur-3xl pointer-events-none"></div>
                </div>

                {/* Form Section (Right) - 7 Cols */}
                <div className="lg:col-span-7 p-8 sm:p-14 lg:p-20 bg-white flex flex-col justify-center">
                    {/* Header for Mobile */}
                    <div className="mb-10 lg:hidden flex items-center gap-3">
                        <div className="w-8 h-8 bg-[#2563EB] rounded-lg flex items-center justify-center">
                            <Zap className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-xl font-bold text-slate-900 tracking-tighter">SubSmart</span>
                    </div>

                    <div className="max-w-[420px] mx-auto w-full">
                        <div className="mb-12 text-center lg:text-left">
                            <h3 className="text-3xl font-black text-slate-900 tracking-tighter mb-2">Welcome Back</h3>
                            <p className="text-slate-500 font-bold text-sm uppercase tracking-widest">Identification phase required</p>
                        </div>

                        <form onSubmit={handleLogin} className="space-y-6">
                            <AnimatePresence mode="wait">
                                {error && (
                                    <motion.div
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, scale: 0.95 }}
                                        className="p-4 rounded-2xl bg-rose-50 border border-rose-100 text-rose-600 flex items-center gap-3 text-xs font-bold"
                                    >
                                        <AlertCircle className="w-4 h-4 shrink-0" />
                                        {error}
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            <div className="space-y-4">
                                <div className="group relative">
                                    <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                                        <Mail className="w-5 h-5 text-slate-300 group-focus-within:text-blue-600 transition-colors duration-300" />
                                    </div>
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="Identification Address"
                                        disabled={isLoading}
                                        className="w-full pl-14 pr-6 py-4.5 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-4 focus:ring-blue-600/5 focus:border-blue-600 transition-all text-slate-900 font-bold placeholder:text-slate-300 disabled:opacity-50"
                                    />
                                </div>

                                <div className="group relative">
                                    <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                                        <Lock className="w-5 h-5 text-slate-300 group-focus-within:text-blue-600 transition-colors duration-300" />
                                    </div>
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder="Secret Password"
                                        disabled={isLoading}
                                        className="w-full pl-14 pr-14 py-4.5 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-4 focus:ring-blue-600/5 focus:border-blue-600 transition-all text-slate-900 font-bold placeholder:text-slate-300 disabled:opacity-50"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-300 hover:text-slate-500 transition-colors duration-300"
                                    >
                                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                    </button>
                                </div>
                            </div>

                            <div className="flex items-center justify-between px-1">
                                <label className="flex items-center gap-2.5 cursor-pointer group">
                                    <input type="checkbox" className="w-5 h-5 rounded border-slate-300 bg-white text-blue-600 focus:ring-0 transition-all cursor-pointer" />
                                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest group-hover:text-slate-600 transition-colors">Remember Node</span>
                                </label>
                                <button type="button" className="text-[10px] font-black text-blue-600 hover:text-blue-700 transition-colors uppercase tracking-widest hover:underline decoration-2 underline-offset-4 flex items-center gap-1">
                                    Lost Password <ChevronRight className="w-3 h-3" />
                                </button>
                            </div>

                            <button
                                type="submit"
                                disabled={isLoading}
                                className={cn(
                                    "w-full py-5 bg-[#2563EB] text-white rounded-2xl font-black text-sm uppercase tracking-[0.2em] transition-all relative overflow-hidden group active:scale-[0.98] shadow-lg shadow-blue-500/20",
                                    isLoading ? "opacity-80 cursor-wait" : "hover:bg-[#1D4ED8] hover:shadow-[0_10px_40px_rgba(37,99,235,0.3)]"
                                )}
                            >
                                <span className={cn("inline-flex items-center gap-2 transition-all duration-300", isLoading && "opacity-0 scale-90")}>
                                    Authenticate Access <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                                </span>

                                {isLoading && (
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <Loader2 className="w-6 h-6 animate-spin" />
                                    </div>
                                )}
                            </button>
                        </form>

                        <div className="mt-14 flex flex-col items-center gap-5 text-center">
                            <div className="px-5 py-2.5 bg-blue-50/50 rounded-full border border-blue-100 inline-flex items-center gap-2">
                                <ShieldCheck className="w-4 h-4 text-blue-600" />
                                <span className="text-[10px] font-black text-blue-800 uppercase tracking-widest">Full Security compliance active</span>
                            </div>
                            <p className="text-[9px] font-black text-slate-300 uppercase tracking-[0.4em] mt-2">Certified by SubSmart Systems</p>
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Visual Validator: Version Detail */}
            <div className="fixed bottom-10 left-10 flex flex-col gap-1 items-start text-slate-300 font-bold uppercase tracking-[0.3em] text-[10px] pointer-events-none">
                <span className="text-slate-200">System Redesign</span>
                <span>Elite Light Phase</span>
            </div>
        </div>
    )
}

export default Login
