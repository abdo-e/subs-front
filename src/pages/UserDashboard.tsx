import React from 'react'
import {
    Zap,
    Clock,
    CreditCard,
    ShieldCheck,
    ArrowRight,
    Star,
    Info,
    ChevronRight,
    TrendingUp,
    Gift
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
}

const UserDashboard: React.FC = () => {
    return (
        <div className="space-y-8 max-w-5xl mx-auto">
            {/* User Hero Section */}
            <motion.header
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative overflow-hidden rounded-3xl bg-slate-900 p-8 text-white shadow-2xl"
            >
                <div className="relative z-10">
                    <div className="flex items-center gap-2 mb-4">
                        <span className="px-2 py-1 bg-primary/20 text-primary-light border border-primary/30 rounded text-[10px] font-bold uppercase tracking-wider">Premium Member</span>
                    </div>
                    <h1 className="text-4xl font-extrabold tracking-tight mb-2">Hello, Abdo!</h1>
                    <p className="text-slate-400 max-w-md">You have 3 active subscriptions and 1 upcoming renewal. Your AI assistant has found 2 ways to optimize your monthly spend.</p>

                    <div className="mt-8 flex flex-wrap gap-4">
                        <button className="px-6 py-3 bg-primary hover:bg-primary/90 text-white rounded-xl font-bold flex items-center gap-2 transition-all active:scale-95 shadow-lg shadow-primary/25">
                            Manage Subscriptions <ArrowRight className="w-4 h-4" />
                        </button>
                        <button className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white border border-white/10 rounded-xl font-bold backdrop-blur-sm transition-all">
                            View Billing History
                        </button>
                    </div>
                </div>

                {/* Abstract Background Element */}
                <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/20 to-transparent pointer-events-none"></div>
                <div className="absolute bottom-[-100px] right-[-50px] w-80 h-80 bg-primary/30 rounded-full blur-[120px] pointer-events-none"></div>
            </motion.header>

            {/* Active Subscriptions Grid */}
            <section aria-labelledby="active-subs-title">
                <div className="flex items-center justify-between mb-6">
                    <h2 id="active-subs-title" className="text-2xl font-bold text-slate-900">Active Services</h2>
                    <button className="text-sm font-semibold text-primary hover:underline">See all activity</button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                        { title: 'Coworking Space', icon: Zap, color: 'bg-amber-500', next: 'Mar 12, 2026', price: '$299/mo', status: 'Renewing Soon' },
                        { title: 'Fitness Center', icon: Activity, color: 'bg-emerald-500', next: 'Apr 04, 2026', price: '$45/mo', status: 'Active' },
                        { title: 'Cloud Training', icon: ShieldCheck, color: 'bg-blue-500', next: 'May 20, 2026', price: '$150/mo', status: 'Active' }
                    ].map((svc, i) => (
                        <motion.div
                            key={svc.title}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.1 }}
                            whileHover={{ y: -5 }}
                            className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative group cursor-pointer"
                        >
                            <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center mb-6 text-white shadow-lg", svc.color)}>
                                <svc.icon className="w-6 h-6" />
                            </div>
                            <h3 className="text-lg font-bold mb-1">{svc.title}</h3>
                            <p className="text-slate-500 text-sm mb-4">Renewal: <span className="font-semibold text-slate-700">{svc.next}</span></p>

                            <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100">
                                <span className="text-xl font-bold text-slate-900">{svc.price}</span>
                                <span className={cn(
                                    "px-2 py-1 rounded-lg text-[10px] font-bold uppercase tracking-tight",
                                    svc.status.includes('Soon') ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'
                                )}>{svc.status}</span>
                            </div>

                            {/* Hover Action */}
                            <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button className="p-2 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors" aria-label={`Manage ${svc.title}`}>
                                    <ChevronRight className="w-4 h-4 text-slate-400" />
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Smart Concierge & Perks */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* AI Savings Assistant */}
                <div className="bg-indigo-50 rounded-3xl p-8 border border-indigo-100 relative overflow-hidden group">
                    <div className="relative z-10">
                        <div className="flex items-center gap-2 text-indigo-600 mb-6">
                            <Star className="w-5 h-5 fill-current" />
                            <span className="text-xs font-bold uppercase tracking-widest">Smart Optimizer</span>
                        </div>
                        <h3 className="text-2xl font-bold text-slate-900 mb-4">Potential Savings Identified</h3>
                        <p className="text-slate-600 mb-8 leading-relaxed">It looks like you're not using the full capacity of your "Coworking Pro" plan. Downgrading to "Coworking Flex" could save you <span className="text-indigo-600 font-bold">$120/month</span>.</p>

                        <div className="flex gap-3">
                            <button className="px-5 py-2.5 bg-indigo-600 text-white rounded-xl font-bold text-sm shadow-lg shadow-indigo-600/20 hover:bg-indigo-700 active:scale-95 transition-all">
                                Apply Recommendation
                            </button>
                            <button className="px-5 py-2.5 bg-white text-indigo-600 border border-indigo-200 rounded-xl font-bold text-sm hover:bg-indigo-50 transition-all">
                                Learn More
                            </button>
                        </div>
                    </div>
                    {/* Decorative element */}
                    <div className="absolute bottom-[-40px] right-[-20px] opacity-10 group-hover:opacity-20 transition-opacity rotate-12">
                        <TrendingUp className="w-48 h-48 text-indigo-900" />
                    </div>
                </div>

                {/* Exclusive Perks */}
                <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-2 text-primary">
                            <Gift className="w-5 h-5" />
                            <span className="text-xs font-bold uppercase tracking-widest">Member Perks</span>
                        </div>
                        <button className="text-slate-400 hover:text-slate-600 transition-colors" aria-label="Perks Information">
                            <Info className="w-5 h-5" />
                        </button>
                    </div>

                    <div className="space-y-4">
                        {[
                            { label: 'Free Guest Pass', desc: 'Valid at all Fitness Center locations', code: 'GEST_2024' },
                            { label: '10% Off Training', desc: 'Applies to any new cloud certification', code: 'CERT_10OFF' }
                        ].map((perk) => (
                            <div key={perk.label} className="flex items-center gap-4 p-4 border border-slate-100 rounded-2xl hover:bg-slate-50 transition-colors group cursor-pointer">
                                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                                    <Star className="w-5 h-5 text-slate-400 group-hover:text-primary transition-colors" />
                                </div>
                                <div className="flex-1">
                                    <h4 className="text-sm font-bold text-slate-900">{perk.label}</h4>
                                    <p className="text-xs text-slate-500">{perk.desc}</p>
                                </div>
                                <span className="bg-slate-100 px-3 py-1.5 rounded-lg text-xs font-mono font-bold text-slate-500 uppercase">{perk.code}</span>
                            </div>
                        ))}
                    </div>

                    <button className="w-full mt-6 py-3 text-sm font-bold text-slate-500 hover:text-primary transition-colors">
                        Discover More Perks
                    </button>
                </div>
            </div>

            {/* Billing Overview */}
            <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
                <div className="p-8 border-b border-slate-100 flex items-center justify-between">
                    <div>
                        <h3 className="text-xl font-bold text-slate-900">Payment Breakdown</h3>
                        <p className="text-sm text-slate-500 mt-1">Total monthly subscription cost</p>
                    </div>
                    <div className="text-right">
                        <p className="text-xs text-slate-400 uppercase font-bold tracking-widest">Est. Monthly Total</p>
                        <p className="text-3xl font-extrabold text-slate-900 mt-1">$494.00</p>
                    </div>
                </div>

                <div className="p-8 bg-slate-50/50">
                    <div className="flex items-start gap-4 p-4 bg-white rounded-2xl border border-slate-100 shadow-sm">
                        <div className="p-3 bg-primary/10 rounded-xl">
                            <CreditCard className="w-6 h-6 text-primary" />
                        </div>
                        <div className="flex-1">
                            <h4 className="text-sm font-bold text-slate-900">Primary Payment Method</h4>
                            <p className="text-xs text-slate-500 mt-1">Visa ending in •••• 4242</p>
                        </div>
                        <button className="text-xs font-bold text-primary hover:underline px-3 py-1 bg-primary/5 rounded-lg">Change</button>
                    </div>
                </div>
            </div>
        </div>
    )
}

// Dummy Activity component since it was used in map but not defined in icons
const Activity: React.FC<{ className?: string }> = ({ className }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
    >
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
    </svg>
)

export default UserDashboard
