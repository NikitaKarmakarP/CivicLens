'use client';

import { motion } from 'framer-motion';
import {
    Newspaper, Zap, Calendar, ArrowRight,
    Share2, Bookmark, Bell, Search,
    Filter, Megaphone
} from 'lucide-react';
import Link from 'next/link';

const UPDATES = [
    {
        id: 1,
        title: "PM-Kisan 17th Installment Dates Announced",
        desc: "The Ministry of Agriculture has confirmed the disbursement date for the next installment. Check your bank linkage status today.",
        date: "2 hours ago",
        category: "Agriculture",
        priority: "High",
        impact: "110M+ Farmers"
    },
    {
        id: 2,
        title: "New Digital India Internship Scheme Launched",
        desc: "Open for 2nd and 3rd-year engineering students. Monthly stipend of ₹15,000 for remote civic-tech projects.",
        date: "5 hours ago",
        category: "Education",
        priority: "Medium",
        impact: "Students"
    },
    {
        id: 3,
        title: "Aadhaar-PAN Linkage Deadline Extended",
        desc: "UIDAI has extended the deadline due to server maintenance. No penalty will be levied until March 2026.",
        date: "1 day ago",
        category: "Compliance",
        priority: "Critical",
        impact: "All Citizens"
    }
];

export default function UpdatesPage() {
    return (
        <div className="min-h-screen bg-white dark:bg-[#121212]">

            {/* --- HERO SECTION --- */}
            <section className="pt-24 pb-16 px-4 border-b border-gray-100 dark:border-gray-800">
                <div className="container mx-auto max-w-6xl">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-12">
                        <div className="max-w-2xl text-left">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 font-bold text-xs uppercase tracking-widest mb-6"
                            >
                                <Megaphone size={14} className="animate-bounce" /> Live Newsroom
                            </motion.div>
                            <motion.h1
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 }}
                                className="text-4xl md:text-7xl font-black text-gray-900 dark:text-white tracking-tighter mb-6"
                            >
                                New <span className="text-blue-600">Announcements</span>
                            </motion.h1>
                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                                className="text-xl text-gray-500 dark:text-gray-400 leading-relaxed"
                            >
                                Stay ahead with real-time updates on scheme launches, deadline extensions, and policy implementation.
                            </motion.p>
                        </div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="bg-blue-600 rounded-[40px] p-8 text-white shadow-2xl shadow-blue-500/30 relative overflow-hidden group"
                        >
                            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl group-hover:scale-150 transition-transform duration-700" />
                            <Bell className="mb-4 opacity-80" size={32} />
                            <h3 className="text-2xl font-black mb-2">Instant Alerts</h3>
                            <p className="text-blue-100 text-xs mb-6 opacity-80 uppercase tracking-widest font-bold">Never miss an update</p>
                            <button className="w-full py-4 bg-white text-blue-600 font-black rounded-2xl hover:bg-blue-50 transition-all text-sm">
                                Enable Push Notifications
                            </button>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* --- FILTER & SEARCH --- */}
            <section className="py-12 bg-gray-50 dark:bg-gray-900/50">
                <div className="container mx-auto max-w-6xl px-4">
                    <div className="flex flex-col lg:flex-row gap-6 items-center">
                        <div className="relative flex-1">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                            <input
                                type="text"
                                placeholder="Search announcements..."
                                className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 outline-none focus:ring-2 ring-blue-500/20 text-sm font-medium"
                            />
                        </div>
                        <div className="flex gap-4">
                            <select className="px-6 py-4 rounded-2xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 outline-none text-sm font-bold text-gray-600 dark:text-gray-400 cursor-pointer">
                                <option>All Categories</option>
                                <option>Agriculture</option>
                                <option>Education</option>
                                <option>Compliance</option>
                            </select>
                            <button className="px-6 py-4 bg-gray-900 dark:bg-white dark:text-gray-900 text-white font-bold rounded-2xl flex items-center gap-2 hover:bg-black transition-all">
                                <Filter size={18} /> Filter Results
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* --- UPDATES LIST --- */}
            <section className="py-20 px-4">
                <div className="container mx-auto max-w-5xl">
                    <div className="space-y-6">
                        {UPDATES.map((item, idx) => (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                className="group bg-white dark:bg-gray-900 p-8 rounded-[32px] border border-gray-100 dark:border-gray-800 hover:border-blue-500/50 shadow-sm hover:shadow-2xl hover:shadow-blue-500/5 transition-all relative overflow-hidden"
                            >
                                <div className="flex flex-col md:flex-row gap-8 items-start">
                                    <div className="flex-1 space-y-4">
                                        <div className="flex flex-wrap items-center gap-4">
                                            <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest ${item.priority === 'Critical' ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'
                                                }`}>
                                                {item.category} • {item.priority}
                                            </span>
                                            <span className="flex items-center gap-1.5 text-xs text-gray-400 font-bold uppercase tracking-tighter">
                                                <Calendar size={14} /> {item.date}
                                            </span>
                                        </div>
                                        <h2 className="text-2xl md:text-3xl font-black text-gray-900 dark:text-white group-hover:text-blue-600 transition-colors">
                                            {item.title}
                                        </h2>
                                        <p className="text-gray-500 dark:text-gray-400 leading-relaxed font-medium">
                                            {item.desc}
                                        </p>
                                        <div className="flex items-center gap-8 pt-4">
                                            <div className="text-left">
                                                <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Target Impact</div>
                                                <div className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-tight">{item.impact}</div>
                                            </div>
                                            <div className="h-8 w-px bg-gray-100 dark:bg-gray-800" />
                                            <button className="flex items-center gap-2 text-sm font-black text-blue-600 hover:gap-4 transition-all">
                                                Full details & Eligibility <ArrowRight size={18} />
                                            </button>
                                        </div>
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <button className="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl text-gray-400 hover:text-blue-600 transition-all">
                                            <Bookmark size={20} />
                                        </button>
                                        <button className="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl text-gray-400 hover:text-blue-600 transition-all">
                                            <Share2 size={20} />
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Newsletter */}
                    <div className="mt-20 p-12 bg-gray-900 rounded-[48px] text-center relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                        <h3 className="text-3xl md:text-4xl font-black text-white mb-6">Want these in your Inbox?</h3>
                        <p className="text-gray-400 mb-10 max-w-lg mx-auto">Join the 10,000+ citizens who receive daily "Civic Alert" summaries every morning at 8:00 AM.</p>
                        <form className="max-w-md mx-auto flex flex-col sm:flex-row gap-4">
                            <input
                                type="email"
                                placeholder="Mobile number or Email"
                                className="flex-1 px-8 py-4 bg-white/10 rounded-2xl outline-none focus:ring-2 ring-blue-500 border border-white/10 text-white font-medium shadow-sm transition-all"
                            />
                            <button className="px-10 py-4 bg-blue-600 text-white font-black rounded-2xl hover:bg-blue-700 transition-all">
                                Sign Up
                            </button>
                        </form>
                    </div>
                </div>
            </section>

        </div>
    );
}
