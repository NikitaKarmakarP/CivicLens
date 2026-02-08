'use client';

import { motion } from 'framer-motion';
import {
    BookOpen, Search, UserCheck, FileText,
    ArrowRight, CheckCircle, Zap, Shield,
    Smartphone, Globe, ExternalLink, HelpCircle
} from 'lucide-react';
import Link from 'next/link';

export default function HowItWorksPage() {
    return (
        <div className="min-h-screen bg-white dark:bg-[#121212]">

            {/* --- HERO SECTION --- */}
            <section className="relative min-h-[70vh] flex items-center justify-center pt-24 pb-16 px-4">
                <div className="absolute inset-0 pointer-events-none overflow-hidden">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-blue-50 dark:bg-blue-900/10 rounded-full blur-[120px]" />
                </div>

                <div className="container mx-auto max-w-5xl text-center relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 font-bold text-xs uppercase tracking-widest mb-8 border border-blue-200 dark:border-blue-800"
                    >
                        <BookOpen size={14} /> Civic Literacy 101
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-5xl md:text-8xl font-black text-gray-900 dark:text-white mb-8 tracking-tighter"
                    >
                        Master your <span className="text-blue-600">Rights.</span><br />
                        Skip the <span className="italic underline decoration-blue-200 underline-offset-8">Chaos.</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-xl md:text-2xl text-gray-500 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed mb-12"
                    >
                        Government schemes are designed to help you, but the process is often broken.
                        CivicLens fixes this. Here is how you go from unaware to applied in minutes.
                    </motion.p>
                </div>
            </section>

            {/* --- STEPS SECTION --- */}
            <section className="py-32 px-4 bg-gray-50 dark:bg-gray-900/30 border-y border-gray-100 dark:border-gray-800">
                <div className="container mx-auto max-w-6xl">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-16 relative">
                        {/* Connecting Line (Desktop) */}
                        <div className="hidden md:block absolute top-[100px] left-[10%] right-[10%] h-[2px] bg-dashed-line pointer-events-none" />

                        <StepCard
                            num="01"
                            icon={<Search size={32} />}
                            title="The Discovery"
                            desc="Input your basic criteria—age, occupation, income. Our browser-based engine matches 500+ schemes in milliseconds."
                        />
                        <StepCard
                            num="02"
                            icon={<Shield size={32} />}
                            title="Zero-Storage Verification"
                            desc="Upload your documents for a local eligibility check. We never store them. Your data stays in your browser's memory."
                        />
                        <StepCard
                            num="03"
                            icon={<CheckCircle size={32} />}
                            title="Direct Application"
                            desc="We give you the direct, verified link to the official government portal. No middlemen, no bribes, no confusion."
                        />
                    </div>
                </div>
            </section>

            {/* --- PHILOSOPHY SECTION --- */}
            <section className="py-32 px-4">
                <div className="container mx-auto max-w-5xl">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                        <div className="space-y-8">
                            <h2 className="text-4xl md:text-6xl font-black leading-tight text-gray-900 dark:text-white">
                                Why we built <br />
                                <span className="text-blue-600 italic">CivicLens.</span>
                            </h2>
                            <p className="text-xl text-gray-500 dark:text-gray-400 leading-relaxed font-medium">
                                We believe that digital infrastructure for the public should be open, private, and extremely fast.
                            </p>
                            <div className="space-y-6">
                                <ValueItem icon={<Zap className="text-orange-500" />} title="Sub-100ms Matching" desc="No heavy database rounds. All matching logic happens in your browser." />
                                <ValueItem icon={<Smartphone className="text-blue-500" />} title="Rural First" desc="Optimized for sub-$100 Android phones and slow 2G connections." />
                                <ValueItem icon={<Globe className="text-green-500" />} title="Native Language" desc="Available in Hindi, Bengali, and English from day one." />
                            </div>
                        </div>
                        <div className="relative">
                            <div className="absolute inset-0 bg-blue-600/10 rounded-[60px] blur-3xl" />
                            <div className="relative bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-[48px] p-12 shadow-2xl overflow-hidden group">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-xl" />
                                <h3 className="text-2xl font-black mb-8">Ready to start?</h3>
                                <div className="space-y-4">
                                    <Link href="/check-eligibility" className="flex items-center justify-between p-6 bg-blue-600 text-white rounded-3xl hover:bg-black transition-all group">
                                        <span className="font-bold">Eligibility Checker</span>
                                        <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
                                    </Link>
                                    <Link href="/schemes" className="flex items-center justify-between p-6 bg-gray-50 dark:bg-gray-700 rounded-3xl hover:bg-gray-100 dark:hover:bg-gray-600 transition-all group">
                                        <span className="font-bold text-gray-900 dark:text-white">Browse Schemes</span>
                                        <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* --- FAQ MINI SECTION --- */}
            <section className="py-24 px-4 bg-gray-50 dark:bg-gray-900/50">
                <div className="container mx-auto max-w-3xl text-center">
                    <h2 className="text-3xl font-black text-gray-900 dark:text-white mb-12">Common Questions</h2>
                    <div className="space-y-4 text-left">
                        <FAQItem question="Do you help with the actual application?" answer="We guide you through the requirements and preparation. For the final submission, we direct you to the official government portal (like india.gov.in) to ensure your data is handled legally." />
                        <FAQItem question="Is CivicLens a government app?" answer="No, we are a civic-tech project built by volunteers. We use official government APIs and gazette notifications to provide you with the most accurate data." />
                    </div>
                    <div className="mt-12 text-center">
                        <Link href="/help" className="text-blue-600 font-bold hover:underline">View all Help Topics</Link>
                    </div>
                </div>
            </section>

        </div>
    );
}

function StepCard({ num, icon, title, desc }: any) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center text-center space-y-6"
        >
            <div className="relative">
                <div className="w-24 h-24 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center border-4 border-blue-100 dark:border-blue-900 shadow-xl relative z-10">
                    <div className="text-blue-600">{icon}</div>
                </div>
                <div className="absolute -top-4 -right-4 w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-black text-sm border-4 border-white dark:border-gray-900 z-20">
                    {num}
                </div>
            </div>
            <h3 className="text-2xl font-black text-gray-900 dark:text-white">{title}</h3>
            <p className="text-gray-500 dark:text-gray-400 leading-relaxed text-sm">
                {desc}
            </p>
        </motion.div>
    );
}

function ValueItem({ icon, title, desc }: any) {
    return (
        <div className="flex gap-6">
            <div className="w-12 h-12 bg-gray-50 dark:bg-gray-800 rounded-2xl flex items-center justify-center shrink-0">
                {icon}
            </div>
            <div>
                <h4 className="font-black text-gray-900 dark:text-white mb-1">{title}</h4>
                <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">{desc}</p>
            </div>
        </div>
    );
}

function FAQItem({ question, answer }: { question: string, answer: string }) {
    return (
        <div className="p-6 bg-white dark:bg-gray-800 rounded-3xl border border-gray-100 dark:border-gray-700 shadow-sm">
            <h4 className="font-bold text-gray-900 dark:text-white mb-3 flex items-center gap-3">
                <HelpCircle size={18} className="text-blue-600" /> {question}
            </h4>
            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{answer}</p>
        </div>
    );
}
