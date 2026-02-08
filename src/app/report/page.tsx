'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    AlertTriangle, Shield, CheckCircle, ArrowRight,
    FileText, Link as LinkIcon, AlertCircle,
    Terminal, Info, MessageSquare, Database
} from 'lucide-react';
import Link from 'next/link';

export default function ReportPage() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [type, setType] = useState('data');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setTimeout(() => {
            setIsSubmitting(false);
            setIsSuccess(true);
        }, 2000);
    };

    return (
        <div className="min-h-screen bg-white dark:bg-[#121212]">

            {/* --- HERO SECTION --- */}
            <section className="relative pt-24 pb-16 px-4 bg-red-50 dark:bg-red-900/10 border-b border-red-100 dark:border-red-900/20 overflow-hidden">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-red-200/20 dark:bg-red-900/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 animate-pulse" />

                <div className="container mx-auto max-w-4xl relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 font-bold text-xs uppercase tracking-widest mb-8 border border-red-200 dark:border-red-800"
                    >
                        <AlertTriangle size={14} className="animate-bounce" /> Report an Inaccuracy
                    </motion.div>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-6xl font-black text-gray-900 dark:text-white mb-6 tracking-tighter"
                    >
                        Help us maintain <span className="text-red-600">Perfect</span> Integrity.
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed"
                    >
                        Spotted a broken link, outdated eligibility criteria, or a technical bug?
                        Submit a report and help your fellow citizens access reliable information.
                    </motion.p>
                </div>
            </section>

            <div className="container mx-auto max-w-4xl px-4 py-16">
                <AnimatePresence mode="wait">
                    {!isSuccess ? (
                        <motion.div
                            key="form"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="bg-white dark:bg-gray-900 rounded-[40px] shadow-2xl shadow-gray-200 dark:shadow-none border border-gray-100 dark:border-gray-800 overflow-hidden"
                        >
                            <div className="grid grid-cols-1 lg:grid-cols-12">
                                {/* Form Sidebar */}
                                <div className="lg:col-span-4 bg-gray-50 dark:bg-gray-800/50 p-8 border-r border-gray-100 dark:border-gray-800">
                                    <h3 className="font-bold text-gray-900 dark:text-white mb-6 uppercase tracking-widest text-xs">Report Type</h3>
                                    <div className="space-y-4">
                                        <TypeToggle
                                            active={type === 'data'}
                                            onClick={() => setType('data')}
                                            icon={<Database size={18} />}
                                            label="Data Error"
                                        />
                                        <TypeToggle
                                            active={type === 'tech'}
                                            onClick={() => setType('tech')}
                                            icon={<Terminal size={18} />}
                                            label="Technical Bug"
                                        />
                                        <TypeToggle
                                            active={type === 'emergency'}
                                            onClick={() => setType('emergency')}
                                            icon={<AlertCircle size={18} />}
                                            label="Emergency Help"
                                        />
                                    </div>

                                    <div className="mt-12 p-6 bg-blue-600 rounded-3xl text-white">
                                        <Shield className="mb-4 opacity-80" size={24} />
                                        <p className="font-bold text-sm mb-2">Anonymous Reporting</p>
                                        <p className="text-[10px] leading-relaxed opacity-70">
                                            You can report issues without logging in. Your privacy is protected under our Ethics Policy.
                                        </p>
                                    </div>
                                </div>

                                {/* Main Form */}
                                <div className="lg:col-span-8 p-8 md:p-12">
                                    <form onSubmit={handleSubmit} className="space-y-8">
                                        <div className="space-y-4">
                                            <label className="block text-sm font-bold text-gray-400 uppercase tracking-widest">Identify the Scope</label>
                                            <div className="relative">
                                                <FileText className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                                <input
                                                    type="text"
                                                    placeholder={type === 'data' ? "Which scheme or page has an error?" : "Which feature is broken?"}
                                                    className="w-full pl-12 pr-4 py-4 rounded-2xl bg-gray-50 dark:bg-gray-800 border border-transparent focus:bg-white dark:focus:bg-gray-900 focus:ring-2 ring-blue-500/20 text-gray-900 dark:text-white font-medium outline-none transition-all"
                                                    required
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-4">
                                            <label className="block text-sm font-bold text-gray-400 uppercase tracking-widest">Detail the Inaccuracy</label>
                                            <textarea
                                                rows={4}
                                                placeholder="Describe exactly what needs fixing. Please include what you expected vs what you saw."
                                                className="w-full p-6 rounded-2xl bg-gray-50 dark:bg-gray-800 border border-transparent focus:bg-white dark:focus:bg-gray-900 focus:ring-2 ring-blue-500/20 text-gray-900 dark:text-white font-medium outline-none transition-all resize-none"
                                                required
                                            ></textarea>
                                        </div>

                                        {type === 'data' && (
                                            <div className="space-y-4">
                                                <label className="block text-sm font-bold text-gray-400 uppercase tracking-widest">Reference URL</label>
                                                <div className="relative">
                                                    <LinkIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                                    <input
                                                        type="url"
                                                        placeholder="Provide a link to the official government source..."
                                                        className="w-full pl-12 pr-4 py-4 rounded-2xl bg-gray-50 dark:bg-gray-800 border border-transparent focus:bg-white dark:focus:bg-gray-900 focus:ring-2 ring-blue-500/20 text-gray-900 dark:text-white font-medium outline-none transition-all"
                                                    />
                                                </div>
                                            </div>
                                        )}

                                        <div className="pt-4">
                                            <button
                                                type="submit"
                                                disabled={isSubmitting}
                                                className={`w-full py-5 rounded-[24px] font-black text-lg transition-all shadow-xl flex items-center justify-center gap-3 ${isSubmitting
                                                        ? 'bg-gray-100 text-gray-400'
                                                        : 'bg-red-600 text-white hover:bg-black hover:shadow-red-500/20'
                                                    }`}
                                            >
                                                {isSubmitting ? (
                                                    <>
                                                        <div className="w-5 h-5 border-2 border-gray-300 border-t-gray-500 rounded-full animate-spin" />
                                                        Verifying Data Structure...
                                                    </>
                                                ) : (
                                                    <>Submit Crisis Report <ArrowRight size={20} /></>
                                                )}
                                            </button>
                                            <p className="text-center text-[10px] text-gray-500 font-bold uppercase tracking-tighter mt-4">
                                                * Intentional false reporting may lead to temporary session bans.
                                            </p>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="success"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="bg-white dark:bg-gray-900 rounded-[48px] p-12 md:p-20 text-center shadow-2xl border border-gray-100 dark:border-gray-800"
                        >
                            <div className="w-24 h-24 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-8 text-green-600 dark:text-green-400">
                                <CheckCircle size={48} strokeWidth={2.5} />
                            </div>
                            <h2 className="text-4xl font-black text-gray-900 dark:text-white mb-6">Report Logged Safely</h2>
                            <p className="text-xl text-gray-500 dark:text-gray-400 max-w-lg mx-auto mb-10 leading-relaxed">
                                Our data integrity team has been notified. We will investigate the {type === 'data' ? 'data' : 'technical'} issue immediately.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <button
                                    onClick={() => setIsSuccess(false)}
                                    className="px-10 py-4 bg-gray-900 dark:bg-gray-800 text-white font-bold rounded-2xl hover:bg-black transition-all"
                                >
                                    Log Another Issue
                                </button>
                                <Link
                                    href="/"
                                    className="px-10 py-4 bg-blue-50 dark:bg-blue-900/10 text-blue-600 dark:text-blue-400 font-bold rounded-2xl transition-all"
                                >
                                    Return to Dashboard
                                </Link>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Verification Chain Info */}
            <section className="pb-24 px-4">
                <div className="container mx-auto max-w-4xl">
                    <div className="bg-gray-50 dark:bg-gray-900/50 rounded-[32px] p-8 border border-gray-100 dark:border-gray-800 flex flex-col md:flex-row items-center gap-8">
                        <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-2xl flex items-center justify-center shrink-0">
                            <Info size={32} />
                        </div>
                        <div className="text-left">
                            <h4 className="font-bold text-gray-900 dark:text-white mb-2">Our Response Protocol</h4>
                            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                                Once you submit a report, our system tags it with a priority level.
                                High-impact data errors (e.g., wrong deadlines) are corrected site-wide within 2 hours.
                                Technical bugs are triaged for the next production push.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

        </div>
    );
}

function TypeToggle({ active, onClick, icon, label }: any) {
    return (
        <button
            onClick={onClick}
            type="button"
            className={`w-full p-4 rounded-2xl border-2 transition-all flex items-center gap-4 ${active
                    ? 'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-500/20'
                    : 'bg-white dark:bg-gray-800 border-gray-100 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-blue-300'
                }`}
        >
            <div className={`p-2 rounded-lg ${active ? 'bg-white/20' : 'bg-gray-50 dark:bg-gray-900'}`}>
                {icon}
            </div>
            <span className="font-bold text-sm tracking-tight">{label}</span>
            {active && <CheckCircle size={14} className="ml-auto" />}
        </button>
    );
}
