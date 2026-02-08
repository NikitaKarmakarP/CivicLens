'use client';

import { motion } from 'framer-motion';
import {
    Download, FileText, CheckCircle, Smartphone,
    FileCode, Globe, Monitor, ArrowRight,
    Search, Filter, History, Share2
} from 'lucide-react';
import Link from 'next/link';

const FORMS = [
    { id: 1, name: "PM-Kisan E-KYC Form", size: "1.2 MB", type: "PDF", downloads: "2.5M", lang: "EN | HI | Regional" },
    { id: 2, name: "Standard Disability Certificate", size: "850 KB", type: "Fillable PDF", downloads: "1.1M", lang: "Universal" },
    { id: 3, name: "Student Merit Scholarship (Pre-filled)", size: "1.5 MB", type: "DOCX", downloads: "800k", lang: "EN | Regional" },
    { id: 4, name: "Small Scale Industry Registration", size: "2.1 MB", type: "Interactive PDF", downloads: "450k", lang: "EN | HI" },
];

export default function DownloadFormsPage() {
    return (
        <div className="min-h-screen bg-white dark:bg-[#121212]">

            {/* --- HERO SECTION --- */}
            <section className="pt-32 pb-16 px-4 bg-slate-50 dark:bg-slate-900/10 border-b border-slate-100 dark:border-slate-800">
                <div className="container mx-auto max-w-6xl">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-12">
                        <div className="max-w-2xl text-left">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-bold text-xs uppercase tracking-widest mb-6"
                            >
                                <Download size={14} className="animate-bounce" /> Offline Ready
                            </motion.div>
                            <motion.h1
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="text-4xl md:text-7xl font-black text-gray-900 dark:text-white tracking-tighter mb-6"
                            >
                                Download <span className="text-blue-600">Forms</span>.
                            </motion.h1>
                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 }}
                                className="text-xl text-gray-500 dark:text-gray-400 leading-relaxed font-medium"
                            >
                                Access official, fillable, and printable application forms.
                                Optimized for low-bandwidth environments and mobile printing.
                            </motion.p>
                        </div>
                        <div className="hidden lg:flex flex-col items-center p-8 bg-blue-600 rounded-[48px] text-white shadow-2xl shadow-blue-500/20">
                            <Monitor size={48} className="mb-4" />
                            <div className="text-3xl font-black">450+</div>
                            <div className="text-[10px] font-black opacity-60 uppercase tracking-widest">Available Forms</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* --- FORMS LIST --- */}
            <section className="py-24 px-4 overflow-hidden">
                <div className="container mx-auto max-w-5xl">
                    <div className="space-y-6">
                        {FORMS.map((form, idx) => (
                            <motion.div
                                key={form.id}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                className="group bg-white dark:bg-gray-900 p-8 rounded-[40px] border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-2xl transition-all"
                            >
                                <div className="flex flex-col md:flex-row gap-8 items-center">
                                    <div className="flex-1 space-y-2">
                                        <div className="flex items-center gap-3">
                                            <div className="p-3 bg-blue-50 dark:bg-blue-900/20 text-blue-600 rounded-2xl">
                                                <FileText size={24} />
                                            </div>
                                            <h2 className="text-2xl font-black text-gray-900 dark:text-white group-hover:text-blue-600 transition-colors uppercase tracking-tight">
                                                {form.name}
                                            </h2>
                                        </div>
                                        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest pl-16">
                                            {form.lang} • {form.size} • {form.type}
                                        </p>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <div className="text-right hidden sm:block">
                                            <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none mb-1">Total Downloads</div>
                                            <div className="text-sm font-black text-gray-900 dark:text-white">{form.downloads}</div>
                                        </div>
                                        <button className="px-10 py-5 bg-blue-600 text-white font-black rounded-[24px] hover:bg-black transition-all flex items-center gap-3 shadow-xl shadow-blue-500/10">
                                            Download <Download size={18} />
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Regional Support */}
                    <div className="mt-20 p-12 bg-gray-900 rounded-[48px] text-center border-b-8 border-blue-600">
                        <h3 className="text-3xl font-black text-white mb-6">Need a Regional Language version?</h3>
                        <p className="text-gray-400 mb-10 max-w-lg mx-auto leading-relaxed">
                            Our "Civic Translator" AI can provide unofficial translations of any form
                            into 22 Indian languages to help you understand the requirements.
                        </p>
                        <button className="px-12 py-5 bg-white text-gray-900 font-black rounded-2xl hover:bg-blue-100 transition-all flex items-center gap-2 mx-auto">
                            Request Regional Form <ArrowRight size={20} />
                        </button>
                    </div>
                </div>
            </section>

        </div>
    );
}
