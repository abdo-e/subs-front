import React from 'react'
import {
    TrendingUp,
    Users,
    DollarSign,
    AlertCircle,
    ArrowUpRight,
    ArrowDownRight,
    CheckCircle2,
    ShieldAlert,
    Sparkles,
    Zap,
    Bell,
    ShieldCheck,
    Clock
} from 'lucide-react'
import { ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip, AreaChart, Area } from 'recharts'
import { motion } from 'framer-motion'
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
}

const data = [
    { name: 'Jan', revenue: 4000, active: 2400 },
    { name: 'Feb', revenue: 3000, active: 1398 },
    { name: 'Mar', revenue: 2000, active: 9800 },
    { name: 'Apr', revenue: 2780, active: 3908 },
    { name: 'May', revenue: 1890, active: 4800 },
    { name: 'Jun', revenue: 2390, active: 3800 },
    { name: 'Jul', revenue: 3490, active: 4300 },
]

const StatCard = ({ title, value, change, trend, icon: Icon, color }: any) => (
    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow duration-300">
        <div className="flex items-center justify-between mb-4">
            <div className={cn("p-2 rounded-xl", color)}>
                <Icon className="w-6 h-6 text-white" />
            </div>
            <div className={cn("flex items-center gap-1 text-sm font-medium", trend === 'up' ? 'text-emerald-500' : 'text-rose-500')}>
                {trend === 'up' ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                {change}
            </div>
        </div>
        <p className="text-slate-500 text-sm font-medium">{title}</p>
        <h3 className="text-2xl font-bold mt-1">{value}</h3>
    </div>
)

const Dashboard: React.FC = () => {
    return (
        <div className="space-y-8">
            {/* Top Banner */}
            <div className="bg-gradient-to-r from-primary to-indigo-600 p-8 rounded-3xl text-white relative overflow-hidden">
                <div className="relative z-10 flex items-center justify-between">
                    <div>
                        <h2 className="text-3xl font-bold mb-2">Welcome back, Admin!</h2>
                        <p className="text-white/80 max-w-md">Your subscription platform is performing 24% better than last month. Check out the latest AI insights below.</p>
                        <button className="mt-6 px-6 py-2 bg-white text-primary rounded-xl font-bold text-sm transition-transform hover:scale-105">
                            View Analytics
                        </button>
                    </div>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="w-40 h-40 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center p-8"
                    >
                        <Sparkles className="w-full h-full" />
                    </motion.div>
                </div>
                <div className="absolute top-[-50px] right-[-50px] w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-[-50px] left-[-30px] w-48 h-48 bg-white/10 rounded-full blur-2xl"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard title="Total Revenue" value="$54,230" change="+12.5%" trend="up" icon={DollarSign} color="bg-blue-500" />
                <StatCard title="Active Subscriptions" value="1,284" change="+4.2%" trend="up" icon={Users} color="bg-emerald-500" />
                <StatCard title="Renewal Rate" value="92.4%" change="-1.2%" trend="down" icon={TrendingUp} color="bg-indigo-500" />
                <StatCard title="Pending Validation" value="14" change="Alert" trend="down" icon={AlertCircle} color="bg-amber-500" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Chart */}
                <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200">
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h3 className="text-lg font-bold">Revenue Performance</h3>
                            <p className="text-sm text-slate-500">Monthly overview of subscription earnings</p>
                        </div>
                        <select className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-sm font-medium outline-none focus:ring-2 focus:ring-primary/20">
                            <option>Last 7 Months</option>
                            <option>Last Year</option>
                        </select>
                    </div>
                    <div className="h-80 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={data}>
                                <defs>
                                    <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.1} />
                                        <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 12 }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 12 }} />
                                <Tooltip
                                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                                    cursor={{ stroke: '#3B82F6', strokeWidth: 2 }}
                                />
                                <Area type="monotone" dataKey="revenue" stroke="#3B82F6" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* AI Insights Module */}
                <div className="bg-slate-900 text-white p-6 rounded-2xl relative overflow-hidden flex flex-col">
                    <div className="relative z-10">
                        <div className="flex items-center gap-2 text-indigo-400 mb-6">
                            <Sparkles className="w-5 h-5" />
                            <span className="text-xs font-bold uppercase tracking-wider">AI Intelligent Insights</span>
                        </div>

                        <div className="space-y-4">
                            <div className="p-4 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors cursor-pointer group">
                                <div className="flex items-center gap-3 mb-2">
                                    <div className="p-1 px-2 bg-emerald-500/20 text-emerald-400 rounded text-[10px] font-bold uppercase tracking-tight">Prediction</div>
                                    <TrendingUp className="w-4 h-4 text-emerald-400" />
                                </div>
                                <h4 className="text-sm font-semibold mb-1 group-hover:text-primary transition-colors">Churn Prediction Alert</h4>
                                <p className="text-xs text-white/60">AI predicts a 5% churn risk in the coworking segment next month. Action recommended.</p>
                            </div>

                            <div className="p-4 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors cursor-pointer group">
                                <div className="flex items-center gap-3 mb-2">
                                    <div className="p-1 px-2 bg-rose-500/20 text-rose-400 rounded text-[10px] font-bold uppercase tracking-tight">Security</div>
                                    <ShieldAlert className="w-4 h-4 text-rose-400" />
                                </div>
                                <h4 className="text-sm font-semibold mb-1 group-hover:text-rose-400 transition-colors">Potential Fraud Detected</h4>
                                <p className="text-xs text-white/60">3 unusual patterns detected in the last 24h. Manual review suggested for TPE transactions.</p>
                            </div>

                            <div className="p-4 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors cursor-pointer group">
                                <div className="flex items-center gap-3 mb-2">
                                    <div className="p-1 px-2 bg-blue-500/20 text-blue-400 rounded text-[10px] font-bold uppercase tracking-tight">Growth</div>
                                    <Zap className="w-4 h-4 text-blue-400" />
                                </div>
                                <h4 className="text-sm font-semibold mb-1 group-hover:text-blue-400 transition-colors">Upsell Opportunity</h4>
                                <p className="text-xs text-white/60">High engagement detected in "Basic" users. Recommend "Pro" bundle for 12% conversion lift.</p>
                            </div>
                        </div>

                        <button className="mt-8 w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2">
                            Optimize Performance
                        </button>
                    </div>
                    <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/20 blur-3xl"></div>
                </div>
            </div>

            {/* Recent Subscriptions & Activities */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 overflow-hidden">
                    <div className="p-6 border-b border-slate-100 flex items-center justify-between text-slate-900">
                        <h3 className="text-lg font-bold">Recent Subscriptions</h3>
                        <button className="text-primary text-sm font-semibold hover:underline">View All</button>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider">
                                <tr>
                                    <th className="px-6 py-4">Client</th>
                                    <th className="px-6 py-4">Service</th>
                                    <th className="px-6 py-4">Amount</th>
                                    <th className="px-6 py-4">Status</th>
                                    <th className="px-6 py-4">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 text-slate-900">
                                {[
                                    { name: 'Alice Cooper', service: 'Coworking Pro', amount: '$299', status: 'active', img: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alice' },
                                    { name: 'Bob Wilson', service: 'Gym Membership', amount: '$45', status: 'pending', img: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bob' },
                                    { name: 'Charlie Day', service: 'Cloud Training', amount: '$150', status: 'expired', img: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Charlie' },
                                    { name: 'Diana Ross', service: 'Fiber Optic', amount: '$89', status: 'active', img: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Diana' },
                                ].map((item) => (
                                    <tr key={item.name} className="hover:bg-slate-50/50 transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <img src={item.img} className="w-8 h-8 rounded-full bg-slate-100" alt={item.name} />
                                                <span className="font-medium text-sm">{item.name}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-slate-600">{item.service}</td>
                                        <td className="px-6 py-4 text-sm font-bold">{item.amount}</td>
                                        <td className="px-6 py-4">
                                            <span className={cn(
                                                "px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                                                item.status === 'active' ? 'bg-emerald-100 text-emerald-600' :
                                                    item.status === 'pending' ? 'bg-amber-100 text-amber-600' :
                                                        'bg-slate-100 text-slate-500'
                                            )}>
                                                {item.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
                                                <ArrowUpRight className="w-4 h-4 text-slate-400" />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* System Logs / Activities */}
                <div className="bg-white p-6 rounded-2xl border border-slate-200">
                    <h3 className="text-lg font-bold mb-6 text-slate-900">System Activities</h3>
                    <div className="space-y-6">
                        {[
                            { text: 'Auto-activation successful for #SUB-1284', time: '2 mins ago', icon: Zap, color: 'text-emerald-500' },
                            { text: 'New demand received from Club Alpha', time: '14 mins ago', icon: Bell, color: 'text-blue-500' },
                            { text: 'Failed payment alert: User #8829', time: '1 hour ago', icon: AlertCircle, color: 'text-rose-500' },
                            { text: 'System backup completed', time: '5 hours ago', icon: ShieldCheck, color: 'text-slate-400' },
                        ].map((log, i) => (
                            <div key={i} className="flex gap-4 group">
                                <div className={cn("w-2 h-2 rounded-full mt-2 ring-4 ring-slate-50", log.color.replace('text', 'bg'))}></div>
                                <div>
                                    <p className="text-sm font-medium group-hover:text-primary transition-colors text-slate-900">{log.text}</p>
                                    <p className="text-[10px] text-slate-400 flex items-center gap-1 mt-1">
                                        <Clock className="w-3 h-3" /> {log.time}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <button className="w-full mt-8 py-2 border border-slate-200 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors">
                        View All Logs
                    </button>
                </div>
            </div>

            {/* Subscription Lifecycle Management */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h3 className="text-lg font-bold text-slate-900">Automation Workflow</h3>
                        <p className="text-sm text-slate-500">Real-time status of subscription lifecycle stages</p>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse"></span>
                        <span className="text-xs font-medium text-slate-500">System Live</span>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative">
                    {[
                        { label: 'Demand', status: 'completed', icon: Bell },
                        { label: 'Validation', status: 'current', icon: ShieldCheck },
                        { label: 'Payment', status: 'pending', icon: DollarSign },
                        { label: 'Activation', status: 'pending', icon: Zap },
                        { label: 'Renewal', status: 'pending', icon: Clock },
                    ].map((step, i) => (
                        <div key={step.label} className="relative z-10 flex flex-col items-center">
                            <div className={cn(
                                "w-12 h-12 rounded-full flex items-center justify-center border-4 transition-all duration-300",
                                step.status === 'completed' ? 'bg-emerald-500 border-emerald-100 text-white' :
                                    step.status === 'current' ? 'bg-white border-primary text-primary shadow-lg scale-110' :
                                        'bg-slate-50 border-slate-100 text-slate-400'
                            )}>
                                {step.status === 'completed' ? <CheckCircle2 className="w-6 h-6" /> : <step.icon className="w-6 h-6" />}
                            </div>
                            <p className={cn(
                                "mt-3 text-xs font-bold uppercase tracking-wider",
                                step.status === 'current' ? 'text-primary' : 'text-slate-500'
                            )}>{step.label}</p>
                            <p className="text-[10px] text-slate-400 mt-1">{step.status === 'completed' ? 'Auto-Processed' : step.status === 'current' ? 'Awaiting Human' : 'Queued'}</p>

                            {i < 4 && (
                                <div className="hidden md:block absolute top-6 left-[60%] w-[80%] h-0.5 bg-slate-100 -z-10">
                                    <div className={cn("h-full bg-emerald-500 transition-all duration-1000", step.status === 'completed' ? 'w-full' : 'w-0')}></div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Dashboard
