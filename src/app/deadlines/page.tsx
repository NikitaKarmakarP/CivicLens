'use client';

import { motion } from 'framer-motion';
import {
    Clock, AlertCircle, Calendar, ArrowRight,
    Bell, Filter, Search, CheckCircle, Flame
} from 'lucide-react';
import { useState } from 'react';

const DEADLINES = [
    { id: 1, name: "PM-Kisan 17th Installment", date: "2026-03-15", category: "Agriculture", priority: "Critical", daysLeft: 35 },
    { id: 2, name: "Post-Matric Scholarship (SC/ST)", date: "2026-02-28", category: "Education", priority: "Urgent", daysLeft: 20 },
    { id: 3, name: "PMAY-G Housing Application", date: "2026-04-10", category: "Housing", priority: "Soon", daysLeft: 61 },
    { id: 4, name: "Ujjwala 2.0 Free Connection", date: "2026-02-15", category: "Energy", priority: "Critical", daysLeft: 7 },
];

export default function DeadlineTrackerPage() {
    return (
        <div className="min-h-screen bg-white dark:bg-[#121212]">

            {/* --- HERO SECTION --- */}
            <section className="pt-32 pb-16 px-4 bg-orange-50 dark:bg-orange-950/10 border-b border-orange-100 dark:border-orange-900/20">
                <div className="container mx-auto max-w-6xl">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-12">
                        <div className="max-w-2xl text-left">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 font-bold text-xs uppercase tracking-widest mb-6"
                            >
                                <Clock size={14} className="animate-pulse" /> Precision Timing
                            </motion.div>
                            <motion.h1
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 }}
                                className="text-4xl md:text-7xl font-black text-gray-900 dark:text-white tracking-tighter mb-6"
                            >
                                Deadline <span className="text-orange-600">Tracker</span>.
                            </motion.h1>
                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                                className="text-xl text-gray-500 dark:text-gray-400 leading-relaxed"
                            >
                                Never miss a benefit again. Track upcoming closing dates for schemes,
                                subsidies, and scholarships with millisecond accuracy.
                            </motion.p>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <CountCard val="12" label="Closing Soon" color="text-red-500" />
                            <CountCard val="04" label="Due Today" color="text-orange-600" />
                        </div>
                    </div>
                </div>
            </section>

            {/* --- TRACKER LIST --- */}
            <section className="py-20 px-4">
                <div className="container mx-auto max-w-5xl">
                    <div className="space-y-6">
                        {DEADLINES.map((item, idx) => (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                className="group bg-white dark:bg-gray-900 p-8 rounded-[32px] border border-gray-100 dark:border-gray-800 hover:border-orange-500/50 shadow-sm hover:shadow-2xl transition-all relative overflow-hidden"
                            >
                                <div className="flex flex-col md:flex-row gap-8 items-center">
                                    <div className="flex-1 space-y-4">
                                        <div className="flex items-center gap-3">
                                            <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest ${item.priority === 'Critical' ? 'bg-red-100 text-red-600' : 'bg-orange-100 text-orange-600'
                                                }`}>
                                                {item.priority}
                                            </span>
                                            <span className="text-xs text-gray-400 font-bold uppercase tracking-tighter">
                                                {item.category}
                                            </span>
                                        </div>
                                        <h2 className="text-2xl font-black text-gray-900 dark:text-white group-hover:text-orange-600 transition-colors">
                                            {item.name}
                                        </h2>
                                    </div>

                                    <div className="flex items-center gap-12 text-right">
                                        <div>
                                            <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Closing Date</div>
                                            <div className="text-lg font-black text-gray-900 dark:text-white">{item.date}</div>
                                        </div>
                                        <div className="bg-orange-50 dark:bg-orange-900/20 px-6 py-4 rounded-2xl flex flex-col items-center justify-center min-w-[120px]">
                                            <div className="text-2xl font-black text-orange-600">{item.daysLeft}</div>
                                            <div className="text-[10px] font-black text-orange-600/60 uppercase tracking-widest">Days Left</div>
                                        </div>
                                        <button className="p-4 bg-gray-900 dark:bg-gray-800 text-white rounded-2xl hover:bg-orange-600 transition-all">
                                            <Bell size={20} />
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}

function CountCard({ val, label, color }: any) {
    return (
        <div className="bg-white dark:bg-gray-800 p-6 rounded-[32px] border border-gray-100 dark:border-gray-700 shadow-sm text-center min-w-[140px]">
            <div className={`text-4xl font-black mb-1 ${color}`}>{val}</div>
            <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{label}</div>
        </div>
    );
}
