'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Shield, Clock, Bookmark, Bell, Settings,
    ChevronRight, Zap, TrendingUp, Sun, Moon,
    Activity, ArrowUpRight, CheckCircle2, AlertCircle,
    User, MapPin, Briefcase, GraduationCap, Users,
    Search, LayoutGrid, Calendar, LogOut, ExternalLink
} from 'lucide-react';

export default function Dashboard() {
    const [savedSchemes, setSavedSchemes] = useState<any[]>([]);
    const [greeting, setGreeting] = useState('');
    const [activeTab, setActiveTab] = useState('overview');

    useEffect(() => {
        const hour = new Date().getHours();
        if (hour < 12) setGreeting('Good Morning');
        else if (hour < 18) setGreeting('Good Afternoon');
        else setGreeting('Good Evening');

        setSavedSchemes([
            { id: '1', title: "Prime Minister's Housing Scheme", category: 'Housing', deadline: '2026-12-31', progress: 75, status: 'Active', color: 'blue' },
            { id: '2', title: "National Scholarship Portal", category: 'Education', deadline: '2026-06-30', progress: 30, status: 'Draft', color: 'indigo' },
            { id: '3', title: "Kisan Credit Card", category: 'Agriculture', deadline: '2026-09-15', progress: 100, status: 'Approved', color: 'emerald' },
        ]);
    }, []);

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-[#0B0F1A] pb-24 transition-colors duration-500">

            {/* --- TOP NAVIGATION / HEADER --- */}
            <div className="bg-white/70 dark:bg-[#0B0F1A]/70 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800 sticky top-0 z-50">
                <div className="container mx-auto max-w-7xl px-4 py-4 flex justify-between items-center">
                    <div className="flex items-center gap-6">
                        <Link href="/" className="flex items-center gap-2 group">
                            <div className="bg-blue-600 rounded-xl p-1.5 text-white group-hover:scale-110 transition-transform">
                                <Shield size={24} />
                            </div>
                            <span className="font-black text-xl tracking-tighter dark:text-white">CivicLens</span>
                        </Link>
                        <nav className="hidden md:flex items-center gap-1 bg-slate-100 dark:bg-slate-900 p-1 rounded-2xl">
                            <TabButton active={activeTab === 'overview'} onClick={() => setActiveTab('overview')} label="Overview" />
                            <TabButton active={activeTab === 'applications'} onClick={() => setActiveTab('applications')} label="Applications" />
                            <TabButton active={activeTab === 'profile'} onClick={() => setActiveTab('profile')} label="My Profile" />
                        </nav>
                    </div>

                    <div className="flex items-center gap-4">
                        <button className="relative w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800 transition-all">
                            <Bell size={18} />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-[#0B0F1A]" />
                        </button>
                        <div className="h-8 w-px bg-slate-200 dark:bg-slate-800 hidden md:block" />
                        <Link href="/settings" className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800 transition-all">
                            <Settings size={18} />
                        </Link>
                    </div>
                </div>
            </div>

            {/* --- HERO / WELCOME --- */}
            <div className="pt-12 pb-20 px-4 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />

                <div className="container mx-auto max-w-7xl relative z-10">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10">
                        <div className="space-y-4">
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="flex items-center gap-2 text-slate-500 dark:text-slate-400 font-bold text-sm tracking-tight"
                            >
                                <Sun size={16} className="text-orange-400" /> {new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })}
                            </motion.div>
                            <motion.h1
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 }}
                                className="text-5xl md:text-7xl font-black text-slate-900 dark:text-white tracking-tighter"
                            >
                                {greeting}, <br className="md:hidden" />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Citizen.</span>
                            </motion.h1>
                            <p className="text-lg text-slate-500 dark:text-slate-400 max-w-lg font-medium">
                                You have <span className="text-slate-900 dark:text-white font-black underline decoration-blue-500/30 underline-offset-4">2 active applications</span> and your eligibility was last verified 3 hours ago.
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-4">
                            <Link href="/check-eligibility" className="group px-8 py-4 bg-blue-600 text-white font-black rounded-[2rem] hover:bg-blue-500 transition-all flex items-center gap-3 shadow-2xl shadow-blue-500/30">
                                <Zap size={20} className="group-hover:scale-125 transition-transform" /> Quick Eligibility Check
                            </Link>
                            <Link href="/schemes" className="px-8 py-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white font-black rounded-[2rem] hover:bg-slate-50 dark:hover:bg-slate-800 transition-all shadow-lg flex items-center gap-2">
                                <Search size={20} /> Browse Schemes
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* --- MAIN GRID --- */}
            <div className="container mx-auto max-w-7xl px-4 -mt-8 relative z-20">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                    {/* LEFT PANEL: Core Stats & Tasks */}
                    <div className="lg:col-span-8 space-y-8">

                        {/* 1. Quick Metrics */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <MetricCard label="Active" val="02" icon={<Activity />} color="blue" />
                            <MetricCard label="Eligible" val="14" icon={<CheckCircle2 />} color="emerald" />
                            <MetricCard label="Watch" val="05" icon={<Bookmark />} color="indigo" />
                            <MetricCard label="Alerts" val="01" icon={<AlertCircle />} color="orange" />
                        </div>

                        {/* 2. Active Applications Section */}
                        <div className="bg-white dark:bg-slate-900/50 backdrop-blur-md rounded-[48px] p-10 border border-slate-200 dark:border-slate-800 shadow-xl shadow-slate-200/50 dark:shadow-none">
                            <div className="flex justify-between items-center mb-10">
                                <h3 className="text-2xl font-black text-slate-900 dark:text-white tracking-tighter">Your Applications</h3>
                                <div className="flex gap-2">
                                    <button className="p-3 bg-slate-50 dark:bg-slate-800 rounded-2xl text-slate-400 hover:text-blue-600 transition-all">
                                        <FilterX size={18} />
                                    </button>
                                    <Link href="/status" className="px-6 py-3 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-xs font-black uppercase tracking-widest rounded-2xl hover:bg-blue-600 hover:text-white transition-all">
                                        View Trackers
                                    </Link>
                                </div>
                            </div>

                            <div className="space-y-4">
                                {savedSchemes.map((scheme, idx) => (
                                    <motion.div
                                        key={scheme.id}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: idx * 0.1 }}
                                        className="group p-6 bg-slate-50 dark:bg-slate-800/50 rounded-[32px] border border-transparent hover:border-blue-500/20 hover:bg-white dark:hover:bg-slate-800 transition-all duration-300 relative overflow-hidden"
                                    >
                                        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
                                            <div className="flex items-center gap-6">
                                                <div className={`w-16 h-16 rounded-3xl bg-white dark:bg-slate-700 flex items-center justify-center text-blue-600 shadow-sm transition-transform group-hover:scale-105`}>
                                                    <LayoutGrid size={28} />
                                                </div>
                                                <div>
                                                    <div className="flex items-center gap-2 mb-1">
                                                        <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest">{scheme.category}</span>
                                                        <div className="w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-600" />
                                                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1">
                                                            <Calendar size={10} /> Deadline: {scheme.deadline.split('-')[1]}/{scheme.deadline.split('-')[0].slice(2)}
                                                        </span>
                                                    </div>
                                                    <h4 className="text-xl font-black text-slate-900 dark:text-white tracking-tight leading-snug group-hover:text-blue-600 transition-colors">{scheme.title}</h4>
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-6 w-full md:w-auto">
                                                <div className="flex-1 md:w-32">
                                                    <div className="flex justify-between items-center mb-2">
                                                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Progress</span>
                                                        <span className="text-xs font-black text-slate-900 dark:text-white">{scheme.progress}%</span>
                                                    </div>
                                                    <div className="h-1.5 w-full bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                                                        <motion.div
                                                            initial={{ width: 0 }}
                                                            animate={{ width: `${scheme.progress}%` }}
                                                            transition={{ duration: 1.5, ease: "circOut" }}
                                                            className="h-full bg-blue-600 rounded-full"
                                                        />
                                                    </div>
                                                </div>
                                                <Link href={`/schemes/${scheme.id}`} className="w-12 h-12 bg-white dark:bg-slate-900 rounded-2xl flex items-center justify-center text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-all shadow-sm border border-slate-100 dark:border-slate-800">
                                                    <ChevronRight size={20} />
                                                </Link>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                    </div>

                    {/* RIGHT PANEL: Profile & Insights */}
                    <div className="lg:col-span-4 space-y-8">

                        {/* 1. Identity Card */}
                        <div className="bg-slate-900 dark:bg-blue-900/20 rounded-[48px] p-10 text-white relative overflow-hidden group border border-blue-500/10">
                            <div className="absolute top-0 right-0 p-10 opacity-10 pointer-events-none group-hover:scale-110 transition-transform duration-1000">
                                <Users size={180} />
                            </div>

                            <div className="relative z-10 space-y-8">
                                <div className="flex items-center gap-5">
                                    <div className="w-16 h-16 rounded-[1.5rem] bg-blue-600 flex items-center justify-center text-2xl font-black shadow-2xl shadow-blue-500/50">
                                        NI
                                    </div>
                                    <div>
                                        <h4 className="text-2xl font-black tracking-tighter">Nikita Home</h4>
                                        <div className="flex items-center gap-2 text-blue-300 text-xs font-bold uppercase tracking-widest opacity-80">
                                            <MapPin size={12} /> West Bengal, IN
                                        </div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-3">
                                    <IdentityAttr icon={<Briefcase size={12} />} label="Student" />
                                    <IdentityAttr icon={<Sun size={12} />} label="24 Years" />
                                    <IdentityAttr icon={<Shield size={12} />} label="Tier-1 Profile" />
                                    <IdentityAttr icon={<GraduationCap size={12} />} label="Master's" />
                                </div>

                                <button className="w-full py-4 bg-white text-slate-900 font-black rounded-2xl hover:bg-blue-50 transition-all flex items-center justify-center gap-2 text-sm uppercase tracking-widest shadow-xl">
                                    Edit Persona <ArrowUpRight size={16} />
                                </button>
                            </div>
                        </div>

                        {/* 2. Intelligence Insight */}
                        <motion.div
                            whileHover={{ y: -5 }}
                            className="bg-white dark:bg-slate-900 rounded-[40px] p-8 border-2 border-slate-100 dark:border-slate-800 shadow-xl shadow-slate-200/50 dark:shadow-none relative group"
                        >
                            <div className="w-12 h-12 bg-blue-50 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center text-blue-600 mb-6">
                                <TrendingUp size={24} />
                            </div>
                            <h4 className="text-xl font-black text-slate-900 dark:text-white mb-3 tracking-tight">Smart Match Alert</h4>
                            <p className="text-slate-500 dark:text-slate-400 text-sm font-medium leading-relaxed mb-6">
                                Based on your updated location in <strong>Kolkata</strong>, you are now eligible for the <strong>Bengal IT Talent Grant</strong> worth ₹50,000.
                            </p>
                            <Link href="/schemes" className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 font-black text-xs uppercase tracking-widest hover:translate-x-1 transition-all">
                                Review & Apply <ChevronRight size={14} />
                            </Link>
                        </motion.div>

                        {/* 3. Session Security */}
                        <div className="px-8 py-6 bg-slate-50 dark:bg-slate-900/50 rounded-3xl flex items-center justify-between border border-slate-200 dark:border-slate-800">
                            <div className="flex items-center gap-3">
                                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Client-Side Secure</span>
                            </div>
                            <Link href="/logout" className="text-slate-400 hover:text-red-500 transition-colors">
                                <LogOut size={16} />
                            </Link>
                        </div>

                    </div>
                </div>
            </div>

        </div>
    );
}

function TabButton({ active, label, onClick }: any) {
    return (
        <button
            onClick={onClick}
            className={`px-5 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${active
                    ? 'bg-white dark:bg-slate-800 text-blue-600 shadow-sm'
                    : 'text-slate-500 dark:text-slate-500 hover:text-slate-900 dark:hover:text-slate-300'
                }`}
        >
            {label}
        </button>
    );
}

function MetricCard({ label, val, icon, color }: any) {
    const activeColor = color === 'blue' ? 'text-blue-600 bg-blue-50 dark:bg-blue-900/20' :
        color === 'emerald' ? 'text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20' :
            color === 'indigo' ? 'text-indigo-600 bg-indigo-50 dark:bg-indigo-900/20' :
                'text-orange-600 bg-orange-50 dark:bg-orange-900/20';

    return (
        <motion.div
            whileHover={{ y: -4 }}
            className="bg-white dark:bg-slate-900 p-6 rounded-[32px] border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all group cursor-pointer"
        >
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110 ${activeColor}`}>
                {icon}
            </div>
            <div className="text-3xl font-black text-slate-900 dark:text-white tracking-tighter mb-1">{val}</div>
            <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{label}</div>
        </motion.div>
    );
}

function IdentityAttr({ icon, label }: any) {
    return (
        <div className="flex items-center gap-2 px-3 py-2 bg-white/10 rounded-xl border border-white/5 text-[10px] font-bold uppercase tracking-widest">
            <span className="text-blue-300">{icon}</span>
            <span className="opacity-90">{label}</span>
        </div>
    );
}
