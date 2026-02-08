'use client';

import { motion } from 'framer-motion';
import {
    AlertTriangle, XCircle, Info, CheckCircle,
    ShieldAlert, FileWarning, ArrowRight, CornerDownRight,
    Search, Terminal, Database, Bookmark
} from 'lucide-react';
import Link from 'next/link';

const REJECTIONS = [
    {
        id: 1,
        title: "Income Certificate Mismatch",
        reason: "The income declared in the application doesn't match the digital certificate issued by the Tehsil/Sub-Division officer.",
        solution: "Ensure you use the 'DigiLocker' verified certificate and double-check that the 'validity' of the certificate hasn't expired.",
        impact: "High (Common in 45% of rejections)"
    },
    {
        id: 2,
        title: "Invalid Bank Linkage (Aadhar-Seeding)",
        reason: "Your bank account is not linked to your Aadhar card, preventing the government from making the Direct Benefit Transfer (DBT).",
        solution: "Visit your bank branch and request 'Aadhar Seed-in' for DBT maps. You can verify this status on the UIDAI portal.",
        impact: "Critical (Blocks Payment)"
    },
    {
        id: 3,
        title: "Incomplete Document Uploads",
        reason: "Blurry photos, missing signatures on declarations, or uploading the wrong document in a field.",
        solution: "Use the 'CivicLens Document Scanner' guide to ensure clarity. Always preview the PDF before final submission.",
        impact: "Medium (Request for Review)"
    }
];

export default function RejectionReasonsPage() {
    return (
        <div className="min-h-screen bg-white dark:bg-[#121212]">

            {/* --- HERO SECTION --- */}
            <section className="pt-24 pb-16 px-4 bg-red-50 dark:bg-red-900/10 border-b border-red-100 dark:border-red-900/20">
                <div className="container mx-auto max-w-6xl text-center md:text-left">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-12">
                        <div className="max-w-2xl">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 font-bold text-[10px] uppercase tracking-widest mb-6 border border-red-200 dark:border-red-800"
                            >
                                <ShieldAlert size={14} className="animate-pulse" /> Rejection Mitigation Hub
                            </motion.div>
                            <motion.h1
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="text-4xl md:text-7xl font-black text-gray-900 dark:text-white tracking-tighter mb-6"
                            >
                                Why was my <span className="text-red-600">Application</span> rejected?
                            </motion.h1>
                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 }}
                                className="text-xl text-gray-500 dark:text-gray-400 font-medium leading-relaxed"
                            >
                                60% of rejections are due to simple, avoidable paperwork errors.
                                We analyzed 100k+ rejection notices to help you get it right the first time.
                            </motion.p>
                        </div>
                        <div className="bg-white dark:bg-gray-800 p-8 rounded-[40px] shadow-2xl border border-gray-100 dark:border-gray-700 w-full md:w-auto text-center">
                            <div className="text-5xl font-black text-red-600 mb-2">60%</div>
                            <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Avoidable Errors</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* --- REJECTION CARDS --- */}
            <section className="py-24 px-4 bg-gray-50/50 dark:bg-gray-900/30">
                <div className="container mx-auto max-w-4xl">
                    <div className="space-y-12">
                        {REJECTIONS.map((item, idx) => (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                className="bg-white dark:bg-gray-900 rounded-[40px] border border-gray-100 dark:border-gray-800 overflow-hidden shadow-sm hover:shadow-2xl transition-all"
                            >
                                <div className="p-8 md:p-12">
                                    <div className="flex items-center gap-4 mb-8">
                                        <div className="w-12 h-12 bg-red-100 dark:bg-red-900/30 text-red-600 rounded-2xl flex items-center justify-center">
                                            <XCircle size={24} />
                                        </div>
                                        <div>
                                            <div className="text-[10px] font-black text-red-600 uppercase tracking-widest">{item.impact}</div>
                                            <h2 className="text-2xl font-black text-gray-900 dark:text-white">{item.title}</h2>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                        <div className="space-y-4">
                                            <div className="flex items-center gap-2 text-xs font-black text-gray-400 uppercase tracking-widest">
                                                <AlertTriangle size={14} className="text-orange-400" /> The Problem
                                            </div>
                                            <p className="text-gray-500 dark:text-gray-400 leading-relaxed font-medium">
                                                {item.reason}
                                            </p>
                                        </div>
                                        <div className="space-y-4">
                                            <div className="flex items-center gap-2 text-xs font-black text-gray-400 uppercase tracking-widest">
                                                <CheckCircle size={14} className="text-green-500" /> The Fix
                                            </div>
                                            <p className="text-gray-700 dark:text-gray-200 leading-relaxed font-bold">
                                                {item.solution}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                                <div className="px-12 py-6 bg-gray-50 dark:bg-gray-800/50 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between">
                                    <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Common in Education & Agriculture</span>
                                    <button className="text-blue-600 font-bold flex items-center gap-2 text-xs hover:gap-4 transition-all">
                                        View Case Study <ArrowRight size={16} />
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* --- APPEAL PROCESS --- */}
            <section className="py-24 px-4">
                <div className="container mx-auto max-w-4xl">
                    <div className="bg-slate-900 rounded-[48px] p-12 md:p-20 text-white relative overflow-hidden text-center md:text-left">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl" />
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                            <div className="space-y-8">
                                <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 rounded-lg text-blue-400 font-bold text-[10px] uppercase tracking-widest">
                                    <CornerDownRight size={14} /> Recovery Protocol
                                </div>
                                <h3 className="text-3xl font-black tracking-tight">Rejected by mistake? <br /> Here's your Appeal Guide.</h3>
                                <p className="text-slate-400 leading-relaxed font-medium">
                                    Sometimes officials make mistakes too. Our Appeal Guide helps you draft a formal response
                                    to the department with verified evidence from your DigiLocker.
                                </p>
                                <button className="px-10 py-5 bg-white text-slate-900 font-black rounded-[24px] hover:bg-blue-50 transition-all flex items-center gap-2 group mx-auto md:mx-0">
                                    Get Appeal Template <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
                                </button>
                            </div>
                            <div className="grid grid-cols-1 gap-4">
                                <AppealStep num="1" title="Get Rejection Code" desc="Find the specific code on your notice." />
                                <AppealStep num="2" title="Gather Evidence" desc="Use our data retrieval tool." />
                                <AppealStep num="3" title="File Online Appeal" desc="Submit via the RTPS portal." />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

        </div>
    );
}

function AppealStep({ num, title, desc }: any) {
    return (
        <div className="flex items-start gap-4 p-6 bg-white/5 border border-white/10 rounded-3xl">
            <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-xs font-black shrink-0">
                {num}
            </div>
            <div>
                <h4 className="font-bold text-white text-sm mb-1">{title}</h4>
                <p className="text-slate-500 text-[10px] uppercase font-black tracking-widest">{desc}</p>
            </div>
        </div>
    );
}
