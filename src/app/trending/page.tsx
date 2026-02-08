'use client';

import { motion } from 'framer-motion';
import {
    Flame, TrendingUp, Users, ArrowRight,
    Star, Heart, Share2, Bookmark, BarChart,
    Search, Filter, Activity
} from 'lucide-react';
import Link from 'next/link';

const TRENDING_SCHEMES = [
    {
        id: "pm-kisan-17",
        title: "PM-Kisan 17th Installment",
        category: "Agriculture",
        growth: "+450%",
        applications: "1.2M this week",
        desc: "The latest installment for land-holding farmers is now active for verification.",
        color: "bg-orange-50 dark:bg-orange-900/20",
        iconColor: "text-orange-600"
    },
    {
        id: "ujjwalla-2",
        title: "Ujjwala 2.0 Free Gas",
        category: "Energy",
        growth: "+210%",
        applications: "800k this week",
        desc: "High demand in rural belts following the 2026 budget expansion notice.",
        color: "bg-blue-50 dark:bg-blue-900/20",
        iconColor: "text-blue-600"
    },
    {
        id: "pmay-g-bonus",
        title: "PMAY-G Housing Bonus",
        category: "Housing",
        growth: "+180%",
        applications: "450k this week",
        desc: "Specific interest spike in West Bengal and Bihar regions for solar-roofing grants.",
        color: "bg-purple-50 dark:bg-purple-900/20",
        iconColor: "text-purple-600"
    }
];

export default function TrendingSchemesPage() {
    return (
        <div className="min-h-screen bg-white dark:bg-[#121212]">

            {/* --- HERO SECTION --- */}
            <section className="pt-32 pb-16 px-4 bg-slate-50 dark:bg-slate-900/20 border-b border-slate-100 dark:border-slate-800">
                <div className="container mx-auto max-w-6xl">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-12">
                        <div className="max-w-2xl text-left">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 font-bold text-xs uppercase tracking-widest mb-6"
                            >
                                <Flame size={14} className="animate-pulse" /> Live Pulse
                            </motion.div>
                            <motion.h1
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="text-4xl md:text-7xl font-black text-gray-900 dark:text-white tracking-tighter mb-6"
                            >
                                Trending <span className="text-orange-600">Schemes</span>.
                            </motion.h1>
                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 }}
                                className="text-xl text-gray-500 dark:text-gray-400 leading-relaxed font-medium"
                            >
                                Real-time application trends. See what your fellow citizens are applying for right now based on recent policy shifts.
                            </motion.p>
                        </div>
                        <div className="bg-white dark:bg-gray-800 p-8 rounded-[48px] shadow-2xl border border-gray-100 dark:border-gray-700 flex flex-col items-center gap-4">
                            <Activity size={48} className="text-orange-500" />
                            <div className="text-center">
                                <div className="text-3xl font-black text-gray-900 dark:text-white">4.5M</div>
                                <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Weekly Interactions</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* --- TRENDING GRID --- */}
            <section className="py-24 px-4 overflow-hidden">
                <div className="container mx-auto max-w-6xl">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

                        {/* Main Feed */}
                        <div className="lg:col-span-8 space-y-8">
                            {TRENDING_SCHEMES.map((scheme, idx) => (
                                <motion.div
                                    key={scheme.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="group relative bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-[40px] p-8 md:p-12 shadow-sm hover:shadow-2xl transition-all overflow-hidden"
                                >
                                    <div className="absolute top-0 right-0 p-12 opacity-5 group-hover:scale-125 transition-transform duration-1000">
                                        <TrendingUp size={160} />
                                    </div>
                                    <div className="relative z-10">
                                        <div className="flex items-center justify-between mb-8">
                                            <div className="flex items-center gap-4">
                                                <div className={`p-4 ${scheme.color} ${scheme.iconColor} rounded-2xl`}>
                                                    <Flame size={28} />
                                                </div>
                                                <div>
                                                    <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{scheme.category}</div>
                                                    <h3 className="text-2xl font-black text-gray-900 dark:text-white group-hover:text-orange-600 transition-colors uppercase tracking-tight">{scheme.title}</h3>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <div className="text-2xl font-black text-green-500">{scheme.growth}</div>
                                                <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Interest Spike</div>
                                            </div>
                                        </div>
                                        <p className="text-lg text-gray-500 dark:text-gray-400 leading-relaxed font-medium mb-10 max-w-2xl">
                                            {scheme.desc}
                                        </p>
                                        <div className="flex items-center justify-between border-t border-gray-100 dark:border-gray-800 pt-8">
                                            <div className="flex items-center gap-2 text-xs font-bold text-gray-400">
                                                <Users size={16} /> {scheme.applications}
                                            </div>
                                            <Link href={`/schemes/${scheme.id}`} className="px-8 py-4 bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-black rounded-2xl hover:bg-orange-600 dark:hover:bg-orange-600 dark:hover:text-white transition-all flex items-center gap-2 text-sm">
                                                Apply Now <ArrowRight size={18} />
                                            </Link>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Sidebar Stats */}
                        <div className="lg:col-span-4 space-y-8">
                            <div className="bg-slate-900 rounded-[48px] p-10 text-white relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-8 opacity-10">
                                    <BarChart size={100} />
                                </div>
                                <h3 className="text-xl font-black mb-6 tracking-tight">Market Sentiments</h3>
                                <div className="space-y-6">
                                    <SentimentItem label="Rural Housing" pct={85} trend="up" />
                                    <SentimentItem label="Skill Development" pct={62} trend="down" />
                                    <SentimentItem label="Solar Energy" pct={94} trend="up" />
                                </div>
                            </div>

                            <div className="bg-orange-50 dark:bg-orange-900/10 rounded-[40px] p-8 border border-orange-100 dark:border-orange-800/30">
                                <h3 className="text-lg font-black text-orange-700 dark:text-orange-400 mb-4">Why is this trending?</h3>
                                <p className="text-sm text-orange-600/70 dark:text-orange-300 leading-relaxed font-medium">
                                    Our AI correlates trends with recent budget allocations and direct social media traffic from official department announcements.
                                </p>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

        </div>
    );
}

function SentimentItem({ label, pct, trend }: any) {
    return (
        <div className="space-y-2">
            <div className="flex justify-between text-xs font-black uppercase tracking-widest text-slate-400">
                <span>{label}</span>
                <span className={trend === 'up' ? 'text-green-400' : 'text-red-400'}>{pct}%</span>
            </div>
            <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                <div className={`h-full rounded-full ${trend === 'up' ? 'bg-green-400' : 'bg-red-400'}`} style={{ width: `${pct}%` }} />
            </div>
        </div>
    );
}
