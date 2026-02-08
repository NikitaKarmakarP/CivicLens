'use client';

import { motion } from 'framer-motion';
import {
    Info, Download, ExternalLink, CheckCircle,
    ShieldCheck, Calendar, Search, Filter,
    FileText, Link as LinkIcon, Flag, MapPin
} from 'lucide-react';
import Link from 'next/link';

const NOTICES = [
    {
        id: 1,
        title: "Official Gazette: Unified Post-Matric Scholarship Framework",
        dept: "Ministry of Social Justice",
        date: "Feb 07, 2026",
        ref: "G.S.R. 142(E)",
        status: "Verified",
        type: "Gazette"
    },
    {
        id: 2,
        title: "Advisory on Fake 'Pradhan Mantri Kanya Labh' Portals",
        dept: "Cyber Security Cell",
        date: "Feb 05, 2026",
        ref: "ADV/2026/09",
        status: "Critical",
        type: "Advisory"
    },
    {
        id: 3,
        title: "Integration of Land Records with PM-Kisan Database",
        dept: "Department of Revenue",
        date: "Feb 01, 2026",
        ref: "REV/LAND/202-A",
        status: "Verified",
        type: "Circular"
    }
];

export default function NoticesPage() {
    return (
        <div className="min-h-screen bg-slate-50 dark:bg-[#121212]">

            {/* --- HERO SECTION --- */}
            <section className="pt-24 pb-12 px-4 bg-white dark:bg-gray-900 border-b border-slate-100 dark:border-gray-800">
                <div className="container mx-auto max-w-6xl">
                    <div className="flex flex-col md:flex-row items-end justify-between gap-8 mb-12">
                        <div className="max-w-2xl text-left">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-bold text-xs uppercase tracking-widest mb-6"
                            >
                                <ShieldCheck size={14} className="text-green-500" /> Official Source Verification
                            </motion.div>
                            <motion.h1
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="text-4xl md:text-7xl font-black text-slate-900 dark:text-white tracking-tighter mb-6"
                            >
                                Official <span className="text-blue-600">Notifications</span>
                            </motion.h1>
                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 }}
                                className="text-xl text-slate-500 dark:text-slate-400 font-medium max-w-xl"
                            >
                                The definitive repository for verified government circulars, gazettes, and official advisories.
                            </motion.p>
                        </div>
                        <div className="flex items-center gap-4 bg-blue-50 dark:bg-blue-900/10 p-4 rounded-3xl border border-blue-100 dark:border-blue-800">
                            <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center text-white shrink-0">
                                <Flag size={24} />
                            </div>
                            <div>
                                <div className="text-[10px] font-black text-blue-600 dark:text-blue-400 uppercase tracking-widest">Update Frequency</div>
                                <div className="text-lg font-black text-slate-900 dark:text-white">Every 4 Hours</div>
                            </div>
                        </div>
                    </div>

                    {/* Quick Search */}
                    <div className="relative max-w-2xl">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search by Notification Number (e.g. G.S.R. 142) or Keyword..."
                            className="w-full pl-12 pr-4 py-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none focus:ring-4 ring-blue-500/10 text-sm font-bold text-slate-900 dark:text-white"
                        />
                    </div>
                </div>
            </section>

            {/* --- NOTICES BOARD --- */}
            <section className="py-16 px-4">
                <div className="container mx-auto max-w-6xl">
                    <div className="bg-white dark:bg-gray-900 rounded-[40px] border border-slate-200 dark:border-gray-800 shadow-sm overflow-hidden">

                        {/* Table Header */}
                        <div className="hidden md:grid grid-cols-12 gap-4 p-6 bg-slate-50 dark:bg-gray-800/50 border-b border-slate-100 dark:border-gray-800 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                            <div className="col-span-1 text-center">Type</div>
                            <div className="col-span-5">Notification Title / Official Reference</div>
                            <div className="col-span-3">Issuing Authority</div>
                            <div className="col-span-2">Date</div>
                            <div className="col-span-1 text-center">Action</div>
                        </div>

                        <div className="divide-y divide-slate-100 dark:divide-gray-800">
                            {NOTICES.map((notice) => (
                                <motion.div
                                    key={notice.id}
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: 1 }}
                                    className="grid grid-cols-1 md:grid-cols-12 gap-4 p-6 items-center hover:bg-slate-50/50 dark:hover:bg-gray-800/30 transition-all group"
                                >
                                    <div className="md:col-span-1 text-center">
                                        <div className={`inline-block px-2 py-1 rounded-lg text-[9px] font-black uppercase tracking-tighter ${notice.type === 'Gazette' ? 'bg-purple-100 text-purple-600' :
                                                notice.type === 'Advisory' ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'
                                            }`}>
                                            {notice.type}
                                        </div>
                                    </div>
                                    <div className="md:col-span-5 space-y-1">
                                        <h3 className="font-bold text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors leading-snug">
                                            {notice.title}
                                        </h3>
                                        <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                            <LinkIcon size={12} /> Ref: {notice.ref}
                                        </div>
                                    </div>
                                    <div className="md:col-span-3 flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400">
                                            <MapPin size={14} />
                                        </div>
                                        <div className="text-xs font-bold text-slate-600 dark:text-slate-400">{notice.dept}</div>
                                    </div>
                                    <div className="md:col-span-2">
                                        <div className="flex items-center gap-2 text-xs font-bold text-slate-400">
                                            <Calendar size={14} /> {notice.date}
                                        </div>
                                    </div>
                                    <div className="md:col-span-1 text-center">
                                        <button className="p-3 bg-white dark:bg-gray-800 rounded-xl border border-slate-100 dark:border-slate-700 text-slate-400 hover:text-blue-600 hover:border-blue-600 transition-all shadow-sm">
                                            <Download size={18} />
                                        </button>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Safety Notice */}
                    <div className="mt-12 p-8 bg-blue-50 dark:bg-blue-900/10 rounded-[32px] border border-blue-100 dark:border-blue-800 flex flex-col md:flex-row items-center gap-8">
                        <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-white shrink-0 shadow-lg shadow-blue-500/20">
                            <ShieldCheck size={32} />
                        </div>
                        <div className="text-left flex-1">
                            <div className="text-sm font-black text-blue-600 dark:text-blue-400 uppercase tracking-widest mb-1">Authenticity Shield</div>
                            <h4 className="font-bold text-slate-900 dark:text-white mb-2">How we verify notifications</h4>
                            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed max-w-2xl">
                                Every notification listed here is signed by a verified government official and cross-checked against
                                the National Informatics Centre (NIC) database. Notices marked as <span className="text-red-600 font-bold">Critical Advisory</span> are
                                triaged by our cyber security cell to warn citizens of active fraudulent websites.
                            </p>
                        </div>
                        <button className="px-8 py-4 bg-gray-900 dark:bg-white dark:text-gray-900 text-white font-black rounded-2xl hover:bg-black transition-all text-sm shrink-0">
                            Report a Fake Notice
                        </button>
                    </div>

                </div>
            </section>

        </div>
    );
}
