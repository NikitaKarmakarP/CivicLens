'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import {
    Shield, Lock, Eye, Zap, Flame,
    CheckCircle, Scale, PenTool, Globe,
    Database, Users, HeartPulse, Fingerprint,
    Search, Server, ArrowRight, Github
} from 'lucide-react';
import { useRef } from 'react';
import Link from 'next/link';

export default function EthicsPage() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
    const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.9]);

    return (
        <div ref={containerRef} className="bg-white dark:bg-[#121212] overflow-hidden">

            {/* --- HERO SECTION --- */}
            <section className="relative min-h-[90vh] flex items-center justify-center pt-20 px-4">
                {/* Background Decor */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute top-1/4 -right-1/4 w-[600px] h-[600px] bg-blue-100/50 dark:bg-blue-900/10 rounded-full blur-[120px]" />
                    <div className="absolute -bottom-1/4 -left-1/4 w-[600px] h-[600px] bg-purple-100/50 dark:bg-purple-900/10 rounded-full blur-[120px]" />
                </div>

                <div className="container mx-auto max-w-5xl text-center relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 font-bold text-xs uppercase tracking-widest mb-8 border border-blue-100 dark:border-blue-800"
                    >
                        <Shield size={14} /> The CivicLens Manifesto
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-5xl md:text-8xl font-black text-gray-900 dark:text-white mb-8 tracking-tighter"
                    >
                        Ethics is not a <span className="text-blue-600">Feature.</span><br />
                        It is our <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Foundation.</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed mb-12"
                    >
                        In a world of data exploitation, we choose sovereignty.
                        CivicLens is built on the belief that access to government benefits
                        should never cost you your privacy.
                    </motion.p>

                    {/* Trust Seal */}
                    <motion.div
                        initial={{ opacity: 0, rotate: -10, scale: 0.8 }}
                        animate={{ opacity: 1, rotate: 0, scale: 1 }}
                        transition={{ delay: 0.5, type: "spring" }}
                        className="relative w-32 h-32 mx-auto mb-12"
                    >
                        <div className="absolute inset-0 bg-blue-600/20 rounded-full animate-ping" />
                        <div className="relative w-full h-full bg-white dark:bg-gray-800 border-4 border-blue-600 rounded-full flex flex-col items-center justify-center p-2 shadow-2xl">
                            <Shield className="text-blue-600 mb-1" size={32} />
                            <span className="text-[10px] font-black text-blue-600 uppercase tracking-tighter text-center">
                                100% Client Side
                            </span>
                        </div>
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                            className="absolute -inset-2 border-2 border-dashed border-blue-400/30 rounded-full"
                        />
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3 }}
                        className="flex flex-wrap items-center justify-center gap-4"
                    >
                        <button className="px-8 py-4 bg-blue-600 text-white font-bold rounded-2xl shadow-xl shadow-blue-200 dark:shadow-none hover:bg-blue-700 hover:-translate-y-1 transition-all">
                            Read the Transparency Report
                        </button>
                        <button className="px-8 py-4 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white font-bold rounded-2xl hover:bg-gray-200 dark:hover:bg-gray-700 transition-all flex items-center gap-2">
                            <Github size={18} /> View Source Code
                        </button>
                    </motion.div>
                </div>
            </section>

            {/* --- PILLAR SECTION --- */}
            <section className="py-32 px-4 border-y border-gray-100 dark:border-gray-800">
                <div className="container mx-auto max-w-6xl">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
                        <PillarCard
                            icon={<Lock size={32} />}
                            title="Zero-Knowledge by Default"
                            desc="Your personal data—income, age, identity—never leaves your browser. Our servers never see it, and we literally cannot sell what we do not have."
                        />
                        <PillarCard
                            icon={<Fingerprint size={32} />}
                            title="Anti-Surveillance Architecture"
                            desc="We use client-side logic for eligibility matching. There are no tracking pixels, no behavioral analytics, and no fingerprinting scripts."
                        />
                        <PillarCard
                            icon={<Database size={32} />}
                            title="Data Sovereignty"
                            desc="You own your profile. You can export your data as a JSON file or wipe it permanently with a single click. No backdoors."
                        />
                    </div>
                </div>
            </section>

            {/* --- IMMERSIVE SECTION: The Middleman --- */}
            <section className="py-32 relative overflow-hidden bg-gray-900 dark:bg-black text-white">
                <div className="absolute inset-0 opacity-20">
                    <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-500/20 via-transparent to-transparent" />
                </div>

                <div className="container mx-auto max-w-6xl px-4 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                        <motion.div
                            whileInView={{ opacity: 1, x: 0 }}
                            initial={{ opacity: 0, x: -50 }}
                            className="space-y-8"
                        >
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-red-600/20 text-red-500 font-bold text-xs uppercase tracking-widest border border-red-900/30">
                                <Flame size={14} /> Our Stance on Exploitation
                            </div>
                            <h2 className="text-4xl md:text-6xl font-black leading-tight">
                                Breaking the <span className="text-red-500">Middleman</span> Economy.
                            </h2>
                            <p className="text-xl text-gray-400 leading-relaxed">
                                For decades, citizens have been forced to pay "middlemen" to access government schemes. These agents often exploit low-literacy users for data and money.
                            </p>
                            <div className="space-y-4">
                                <StanceItem text="No unofficial 'application fees' or registration costs." />
                                <StanceItem text="Direct links to official government portal (.gov.in)." />
                                <StanceItem text="AI-powered jargon breaking to empower the user." />
                            </div>
                        </motion.div>
                        <motion.div
                            whileInView={{ opacity: 1, scale: 1 }}
                            initial={{ opacity: 0, scale: 0.8 }}
                            className="relative aspect-square"
                        >
                            <div className="absolute inset-0 bg-blue-600/10 rounded-[60px] blur-3xl animate-pulse" />
                            <div className="relative bg-gray-800/80 border border-gray-700 rounded-[40px] p-8 md:p-12 backdrop-blur-xl shadow-2xl">
                                <div className="space-y-6">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 bg-green-500/20 text-green-500 rounded-xl flex items-center justify-center">
                                            <CheckCircle size={24} />
                                        </div>
                                        <span className="font-bold text-lg">CivicLens: Direct-to-Citizen</span>
                                    </div>
                                    <div className="p-6 bg-gray-900 rounded-2xl border border-gray-700">
                                        <p className="text-gray-400 mb-4 text-sm font-mono">Verification status...</p>
                                        <div className="flex items-center justify-between">
                                            <div className="h-2 w-3/4 bg-blue-600 rounded-full" />
                                            <span className="text-xs font-bold text-blue-400 uppercase">Secure</span>
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="p-4 bg-gray-900/50 rounded-xl border border-gray-800 text-center">
                                            <div className="text-2xl font-black text-white">$0</div>
                                            <div className="text-[10px] uppercase font-bold text-gray-500">Service Fee</div>
                                        </div>
                                        <div className="p-4 bg-gray-900/50 rounded-xl border border-gray-800 text-center">
                                            <div className="text-2xl font-black text-white">0%</div>
                                            <div className="text-[10px] uppercase font-bold text-gray-500">Data Sharing</div>
                                        </div>
                                    </div>
                                    <button className="w-full py-4 bg-blue-600 text-white font-bold rounded-xl shadow-lg shadow-blue-500/20">
                                        Start Secure Eligibility Check
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* --- DETAILED COMMITMENTS --- */}
            <section className="py-32 px-4">
                <div className="container mx-auto max-w-4xl">
                    <div className="text-center mb-20">
                        <h2 className="text-3xl md:text-5xl font-black text-gray-900 dark:text-white mb-6">Our 5 Core Commitments</h2>
                        <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full" />
                    </div>

                    <div className="space-y-4">
                        <CommitmentAccordion
                            index="01"
                            title="Inclusive Accessibility"
                            desc="We believe digital services are a human right. Our platform is optimized for sub-$100 Android devices and 2G connections. We strip images, reduce JS payloads, and provide Hindi/Bengali support natively."
                        />
                        <CommitmentAccordion
                            index="02"
                            title="AI Explainability"
                            desc="When our AI suggests a scheme, it must provide a 'Source Citation'. Click any 'Why am I eligible?' link to see the exact line from the government gazette that triggered the result."
                        />
                        <CommitmentAccordion
                            index="03"
                            title="Radical Transparency"
                            desc="We open-source our scraper logic and eligibility algorithms. Anyone can audit how we structure data. We are accountable to the public, not to shareholders."
                        />
                        <CommitmentAccordion
                            index="04"
                            title="No 'Nudge' Economics"
                            desc="We do not use dark patterns to force you into high-value schemes. Results are ranked purely by relevance and eligibility confidence, never by commercial interests."
                        />
                        <CommitmentAccordion
                            index="05"
                            title="Security of the Vulnerable"
                            desc="Civil rights are tied to digital safety. We actively work with NGOs to report fraudulent websites and phishing apps that impersonate government portals."
                        />
                    </div>
                </div>
            </section>

            {/* --- CALL TO ACTION --- */}
            <section className="py-20 px-4 bg-blue-50 dark:bg-blue-900/10">
                <div className="container mx-auto max-w-4xl text-center">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Want to learn more about our data handling?</h2>
                    <div className="flex justify-center gap-6">
                        <Link href="/transparency" className="flex items-center gap-2 font-bold text-blue-600 hover:gap-4 transition-all">
                            Data Sources & Verification <ArrowRight size={20} />
                        </Link>
                    </div>
                </div>
            </section>

        </div>
    );
}

function PillarCard({ icon, title, desc }: any) {
    return (
        <motion.div
            whileHover={{ y: -10 }}
            className="group"
        >
            <div className="w-20 h-20 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-3xl flex items-center justify-center mb-8 group-hover:bg-blue-600 group-hover:text-white transition-all transform group-hover:rotate-6 shadow-sm">
                {icon}
            </div>
            <h3 className="text-2xl font-black text-gray-900 dark:text-white mb-4">{title}</h3>
            <p className="text-gray-550 dark:text-gray-400 leading-relaxed text-lg">
                {desc}
            </p>
        </motion.div>
    );
}

function StanceItem({ text }: { text: string }) {
    return (
        <div className="flex items-center gap-3">
            <div className="w-5 h-5 rounded-full bg-green-500/20 text-green-500 flex items-center justify-center shrink-0">
                <CheckCircle size={14} />
            </div>
            <span className="text-gray-300 font-medium">{text}</span>
        </div>
    );
}

function CommitmentAccordion({ index, title, desc }: any) {
    return (
        <motion.div
            initial={false}
            className="border-b border-gray-100 dark:border-gray-800 py-8 group cursor-pointer"
        >
            <div className="flex items-start gap-8">
                <span className="text-xl font-bold bg-gradient-to-br from-gray-200 to-gray-400 dark:from-gray-700 dark:to-gray-900 bg-clip-text text-transparent group-hover:from-blue-400 group-hover:to-blue-600 transition-all shrink-0">
                    {index}
                </span>
                <div className="space-y-4">
                    <h3 className="text-2xl font-black text-gray-900 dark:text-white group-hover:text-blue-600 transition-colors">
                        {title}
                    </h3>
                    <p className="text-gray-500 dark:text-gray-400 leading-relaxed max-w-2xl opacity-0 group-hover:opacity-100 h-0 group-hover:h-auto overflow-hidden transition-all duration-300">
                        {desc}
                    </p>
                </div>
            </div>
        </motion.div>
    );
}
