'use client';

import { motion, AnimatePresence } from 'framer-motion';
import {
    History, Clock, ArrowRight, Trash2,
    Bookmark, Share2, Search, Filter,
    FileText, UserCheck, Smartphone, X,
    ExternalLink, Sparkles, FilterX, MousePointerClick
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useState } from 'react';

const INITIAL_HISTORY = [
    { id: "pm-kisan-17", title: "PM-Kisan 17th Installment", viewedAt: "2 hours ago", category: "Agriculture", status: "Incomplete", progress: 65, query: "farmer subsidy" },
    { id: "pmay-g-housing", title: "PMAY Gramin Housing", viewedAt: "Yesterday", category: "Housing", status: "Read", progress: 100, query: "low income house" },
    { id: "post-matric-sc", title: "Post-Matric Scholarship (SC/ST)", viewedAt: "Feb 05", category: "Education", status: "Not Started", progress: 0, query: "scholarship 2026" },
];

export default function RecentlyViewedPage() {
    const [history, setHistory] = useState(INITIAL_HISTORY);
    const [lastQuery, setLastQuery] = useState("scholarship 2026");
    const router = useRouter();

    const clearAll = () => setHistory([]);
    const removeItem = (id: string, e: React.MouseEvent) => {
        e.stopPropagation();
        setHistory(history.filter(item => item.id !== id));
    };

    const resumeSearch = () => {
        router.push(`/schemes?search=${encodeURIComponent(lastQuery)}`);
    };

    return (
        <div className="min-h-screen bg-white dark:bg-[#121212]">

            {/* --- HERO SECTION --- */}
            <section className="pt-32 pb-16 px-4 bg-slate-50 dark:bg-slate-900/10 border-b border-slate-100 dark:border-slate-800 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-100/30 dark:bg-blue-900/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />

                <div className="container mx-auto max-w-6xl relative z-10">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-12">
                        <div className="max-w-2xl text-left">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-bold text-xs uppercase tracking-widest mb-6 border border-slate-200 dark:border-slate-700"
                            >
                                <History size={14} className="text-blue-600" /> Local Intelligence
                            </motion.div>
                            <motion.h1
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="text-4xl md:text-7xl font-black text-gray-900 dark:text-white tracking-tighter mb-6"
                            >
                                Recently <span className="text-blue-600">Viewed</span>.
                            </motion.h1>
                            <p className="text-xl text-gray-500 dark:text-gray-400 font-medium leading-relaxed">
                                Resume where you left off. Every interaction is mapped for instant continuation.
                            </p>
                        </div>

                        {history.length > 0 && (
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={clearAll}
                                className="flex items-center gap-2 text-[10px] font-black text-red-600 uppercase tracking-widest hover:bg-red-50 dark:hover:bg-red-900/20 px-6 py-4 rounded-2xl transition-all border border-red-100 dark:border-red-900/30"
                            >
                                <Trash2 size={16} /> Purge All Records
                            </motion.button>
                        )}
                    </div>
                </div>
            </section>

            {/* --- MAIN CONTENT --- */}
            <section className="py-24 px-4 min-h-[600px]">
                <div className="container mx-auto max-w-5xl">

                    <AnimatePresence mode="wait">
                        {history.length > 0 ? (
                            <motion.div
                                key="list"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0, y: 20 }}
                                className="space-y-12"
                            >
                                {/* THE "MOST CLICKABLE" CARD */}
                                <motion.div
                                    whileHover={{ y: -8, scale: 1.01 }}
                                    className="relative group cursor-pointer"
                                    onClick={resumeSearch}
                                >
                                    <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-[44px] opacity-20 group-hover:opacity-40 transition-opacity blur-lg" />
                                    <div className="relative p-10 bg-blue-600 rounded-[40px] text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl overflow-hidden border border-white/10">
                                        <div className="absolute top-0 right-0 p-12 opacity-15 pointer-events-none group-hover:scale-110 transition-transform duration-700">
                                            <Search size={160} />
                                        </div>
                                        <div className="flex items-center gap-6 relative z-10">
                                            <div className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-3xl flex items-center justify-center border border-white/20 shadow-inner">
                                                <Sparkles size={36} />
                                            </div>
                                            <div>
                                                <div className="text-[10px] font-black text-blue-100 uppercase tracking-widest mb-1 opacity-70">Resume Your Previous Deep Search</div>
                                                <h2 className="text-3xl md:text-4xl font-black tracking-tight flex items-center gap-3">
                                                    "{lastQuery}" <MousePointerClick size={24} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                                                </h2>
                                            </div>
                                        </div>
                                        <div className="px-10 py-5 bg-white text-blue-600 font-extrabold rounded-2xl group-hover:bg-blue-50 transition-all flex items-center gap-2 text-sm shadow-xl relative z-10">
                                            View Results <ArrowRight size={20} />
                                        </div>
                                    </div>
                                </motion.div>

                                {/* History Timeline */}
                                <div className="space-y-6">
                                    <div className="flex items-center gap-4 px-4 mb-4">
                                        <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest">Saved Application States</h3>
                                        <div className="h-px flex-1 bg-gray-100 dark:bg-gray-800" />
                                    </div>

                                    <AnimatePresence>
                                        {history.map((item, idx) => (
                                            <motion.div
                                                key={item.id}
                                                layout
                                                initial={{ opacity: 0, x: -20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                exit={{ opacity: 0, scale: 0.95 }}
                                                className="group bg-white dark:bg-gray-900 p-8 rounded-[40px] border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-2xl hover:border-blue-500/30 transition-all flex flex-col md:flex-row items-center gap-8 relative cursor-pointer"
                                                onClick={() => router.push(`/schemes/${item.id}`)}
                                            >
                                                <button
                                                    onClick={(e) => removeItem(item.id, e)}
                                                    className="absolute top-8 right-8 p-3 text-gray-300 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl opacity-0 group-hover:opacity-100 transition-all z-20"
                                                >
                                                    <X size={20} />
                                                </button>

                                                <div className="w-16 h-16 bg-slate-50 dark:bg-gray-800 rounded-3xl flex items-center justify-center text-slate-400 shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                                                    <Clock size={28} />
                                                </div>
                                                <div className="flex-1 space-y-4">
                                                    <div className="flex items-center gap-3">
                                                        <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest">{item.category}</span>
                                                        <div className="w-1 h-1 rounded-full bg-gray-200" />
                                                        <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{item.viewedAt}</span>
                                                    </div>
                                                    <h3 className="text-2xl font-black text-gray-900 dark:text-white group-hover:text-blue-600 transition-colors tracking-tight">{item.title}</h3>

                                                    {item.progress > 0 && item.progress < 100 && (
                                                        <div className="space-y-2 max-w-sm">
                                                            <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-gray-400">
                                                                <span>Session Continuity</span>
                                                                <span className="text-blue-600">{item.progress}%</span>
                                                            </div>
                                                            <div className="w-full h-2 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                                                                <motion.div
                                                                    initial={{ width: 0 }}
                                                                    animate={{ width: `${item.progress}%` }}
                                                                    className="h-full bg-gradient-to-r from-blue-500 to-blue-600 rounded-full"
                                                                />
                                                            </div>
                                                        </div>
                                                    )}
                                                </div>
                                                <div className="px-8 py-4 bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-black rounded-2xl opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0 transition-all duration-300 flex items-center gap-2 text-sm shadow-lg whitespace-nowrap">
                                                    Resume App <ArrowRight size={18} />
                                                </div>
                                            </motion.div>
                                        ))}
                                    </AnimatePresence>
                                </div>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="empty"
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="flex flex-col items-center justify-center py-40 text-center"
                            >
                                <div className="w-32 h-32 bg-slate-50 dark:bg-gray-800 rounded-full flex items-center justify-center mb-8 relative">
                                    <div className="absolute inset-0 animate-ping bg-blue-400/10 rounded-full" />
                                    <FilterX size={48} className="text-gray-200 relative z-10" />
                                </div>
                                <h3 className="text-4xl font-black text-gray-900 dark:text-white mb-4 tracking-tighter">Your history is clear.</h3>
                                <p className="text-gray-500 font-medium max-w-sm mx-auto leading-relaxed mb-12">
                                    We've purged all local session records. Your exploration journey starts fresh from here.
                                </p>
                                <Link href="/schemes" className="px-12 py-5 bg-blue-600 text-white font-black rounded-2xl hover:shadow-2xl transition-all flex items-center gap-3">
                                    Start Exploring <ArrowRight size={20} />
                                </Link>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </section>

        </div>
    );
}
