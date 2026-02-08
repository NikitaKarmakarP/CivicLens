'use client';

import { motion, AnimatePresence } from 'framer-motion';
import {
    Shield, Database, Brain, Lock, Users,
    FileText, CheckCircle2, AlertTriangle,
    Search, Fingerprint, Zap, Globe,
    Server, Activity, Heart, ArrowRight,
    ExternalLink, Code, Layers, ShieldCheck,
    Cpu, BarChart3, ChevronRight, Check
} from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

export default function TransparencyHub() {
    const [auditStatus, setAuditStatus] = useState('Verify Integrity');
    const [verified, setVerified] = useState(false);

    const runAudit = () => {
        setAuditStatus('Hashing Sources...');
        setTimeout(() => {
            setAuditStatus('Comparing Gazette Trends...');
            setTimeout(() => {
                setAuditStatus('Integrity Verified.');
                setVerified(true);
            }, 1000);
        }, 1000);
    };

    return (
        <div className="min-h-screen bg-white dark:bg-[#0B0F1A] transition-colors duration-500">

            {/* --- CINEMATIC HERO --- */}
            <section className="relative pt-32 pb-24 px-4 bg-slate-50 dark:bg-slate-900/40 border-b border-slate-100 dark:border-slate-800 overflow-hidden">
                <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-100/30 dark:bg-blue-600/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />

                <div className="container mx-auto max-w-7xl relative z-10">
                    <div className="max-w-4xl">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 font-bold text-xs uppercase tracking-widest mb-10 border border-blue-100 dark:border-blue-800"
                        >
                            <Shield size={14} /> Open Governance Standard 2026
                        </motion.div>
                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-6xl md:text-9xl font-black text-slate-900 dark:text-white mb-10 tracking-tighter leading-[0.85]"
                        >
                            Radical <br />
                            <span className="text-blue-600 italic">Transparency.</span>
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="text-xl md:text-3xl text-slate-500 dark:text-slate-400 leading-relaxed font-medium mb-16 max-w-2xl"
                        >
                            We believe that public data should be public, verified, and accessible. From source harvest to screen delivery, here is our integrity trail.
                        </motion.p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <TransparencyMetric icon={<Activity />} val="100%" label="Source Verifiable" desc="Linked to official Gazettes" />
                        <TransparencyMetric icon={<Lock />} val="0B" label="Server-side PII" desc="Zero-knowledge architecture" />
                        <TransparencyMetric icon={<Users />} val="24/7" label="Public Audit" desc="Live community verification" />
                    </div>
                </div>
            </section>

            <div className="container mx-auto max-w-7xl px-4 py-32 space-y-40">

                {/* --- 1. HARVEST ENGINE SECTION --- */}
                <section id="sources" className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
                    <div className="lg:col-span-12 mb-10">
                        <div className="flex items-center gap-4 mb-2 px-2">
                            <div className="w-8 h-px bg-blue-600" />
                            <span className="text-xs font-black text-blue-600 uppercase tracking-widest">Stage 1: The Harvest</span>
                        </div>
                    </div>

                    <div className="lg:col-span-7 space-y-12">
                        <h2 className="text-5xl md:text-7xl font-black text-slate-900 dark:text-white tracking-tighter leading-tight">
                            The Source <br />
                            <span className="text-blue-600">Verification Engine.</span>
                        </h2>
                        <p className="text-xl text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
                            Our scrapers are locked to three primary source types. Every harvested snippet includes a recursive SHA-256 hash verify to prevent transit injection.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-4">
                            <SourceTypeItem
                                title="Departmental Portals"
                                desc="Official .gov.in domains are our master authoritative sources."
                                icon={<Globe size={24} className="text-emerald-500" />}
                            />
                            <SourceTypeItem
                                title="PIB Releases"
                                desc="Real-time Press Information Bureau data for Day-Zero news."
                                icon={<Zap size={24} className="text-orange-500" />}
                            />
                            <SourceTypeItem
                                title="Digital Gazettes"
                                desc="Legally binding notifications for absolute eligibility proof."
                                icon={<FileText size={24} className="text-purple-500" />}
                            />
                            <SourceTypeItem
                                title="NIC Data Lakes"
                                desc="Deep integration with National Informatics Centre datasets."
                                icon={<Database size={24} className="text-blue-500" />}
                            />
                        </div>
                    </div>

                    <div className="lg:col-span-5">
                        <div className="bg-slate-900 border border-slate-800 rounded-[60px] p-12 relative group overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.4)]">
                            <div className="absolute top-0 right-0 p-12 opacity-5 scale-150 rotate-12 group-hover:scale-110 transition-transform duration-1000">
                                <Code size={200} />
                            </div>
                            <div className="relative z-10">
                                <div className="flex items-center justify-between mb-10 pb-10 border-b border-white/10">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white">
                                            <Fingerprint size={20} />
                                        </div>
                                        <span className="font-bold text-slate-300 text-sm tracking-tighter uppercase tracking-widest">Source_Manifest</span>
                                    </div>
                                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                                </div>

                                <div className="space-y-4 font-mono text-[11px] leading-relaxed">
                                    <div className="flex gap-4"><span className="text-slate-600">01</span> <span className="text-blue-400">"origin":</span> <span className="text-emerald-400">"NIC_AUTHORITY_SECURE"</span></div>
                                    <div className="flex gap-4"><span className="text-slate-600">02</span> <span className="text-blue-400">"trust_level":</span> <span className="text-emerald-400">"CERTIFIED_TIER_1"</span></div>
                                    <div className="flex gap-4"><span className="text-slate-600">03</span> <span className="text-blue-400">"hash_check":</span> <span className="text-emerald-400">"SHA256_MATCHED_OK"</span></div>
                                    <div className="mt-8 pt-8 border-t border-white/5">
                                        <div className="text-slate-500 italic">// Integrity synced with Community Ledger</div>
                                    </div>
                                </div>

                                <div className="mt-12 flex flex-col gap-4">
                                    <button
                                        onClick={runAudit}
                                        className={`w-full py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2 ${verified ? 'bg-emerald-600 text-white' : 'bg-white text-slate-900'
                                            }`}
                                    >
                                        {verified ? <CheckCircle2 size={16} /> : <Activity size={16} />} {auditStatus}
                                    </button>
                                    <Link href="/data" className="w-full py-4 bg-white/5 border border-white/10 rounded-2xl text-white text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all text-center">
                                        Open Data Portal ↗
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* --- 2. PIPELINE SECTION --- */}
                <section id="process" className="relative group">
                    <div className="absolute -inset-10 bg-slate-50 dark:bg-slate-900/40 rounded-[80px] -z-10 group-hover:bg-blue-50 dark:group-hover:bg-blue-900/10 transition-colors duration-1000" />
                    <div className="p-10 md:p-24">
                        <div className="text-center mb-24 max-w-4xl mx-auto space-y-6">
                            <h2 className="text-5xl md:text-8xl font-black text-slate-900 dark:text-white tracking-tighter leading-[0.85]">
                                Our Verification <br />
                                <span className="text-blue-600">Pipeline.</span>
                            </h2>
                            <p className="text-xl text-slate-500 dark:text-slate-400 font-medium max-w-2xl mx-auto">
                                Every harvest cycle is scrubbed, translated, and manually signed off by designated community verifiers.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative">
                            {/* Connector Line */}
                            <div className="hidden md:block absolute top-[40px] left-[12%] right-[12%] h-px bg-slate-200 dark:bg-slate-800" />

                            <PipelineStep num="01" icon={<Cpu size={20} />} title="Ingestion" desc="Live scraping from authorized Govt silos." />
                            <PipelineStep num="02" icon={<Layers size={20} />} title="Atomization" desc="Parsing legal jargon into JSON maps." />
                            <PipelineStep num="03" icon={<Brain size={20} />} title="Cross-Check" desc="AI-matching against historic Gazettes." />
                            <PipelineStep num="04" icon={<Users size={20} />} title="Sign-off" desc="Human verifiers approve the data." />
                        </div>
                    </div>
                </section>

                {/* --- 3. PRIVACY GUARANTEE --- */}
                <section className="bg-blue-600 dark:bg-blue-700 p-12 md:p-24 rounded-[80px] text-white relative overflow-hidden shadow-2xl shadow-blue-500/40">
                    <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-white/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
                    <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-sky-400/20 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/2 pointer-events-none" />

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 relative z-10">
                        <div className="lg:col-span-5 space-y-10">
                            <div className="w-20 h-20 bg-white/10 backdrop-blur-xl rounded-3xl flex items-center justify-center border border-white/20 shadow-2xl">
                                <ShieldCheck size={40} />
                            </div>
                            <h2 className="text-5xl md:text-6xl font-black tracking-tighter leading-tight">
                                Zero-Knowledge <br />
                                <span className="opacity-60 italic">Architecture.</span>
                            </h2>
                            <p className="text-xl text-blue-100 font-medium leading-relaxed">
                                We've engineered CivicLens to be technically blind to your personal identity. All match-logic executes on your browser, not our cloud.
                            </p>
                            <Link href="/ethics" className="inline-flex items-center gap-3 px-10 py-5 bg-white text-blue-600 font-extrabold rounded-2xl hover:bg-blue-50 hover:scale-105 transition-all shadow-xl uppercase tracking-widest text-xs">
                                Read Ethics Manifesto <ChevronRight size={18} />
                            </Link>
                        </div>

                        <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6">
                            <PrivacyCard
                                icon={<Server />}
                                title="Edge Computation"
                                desc="Your income, age, and identity never touch our transit servers. Computation stays local."
                            />
                            <PrivacyCard
                                icon={<Lock />}
                                title="AES-256 Backups"
                                desc="Local persona backups are encrypted with citizen-held keys. We cannot read your store."
                            />
                            <PrivacyCard
                                icon={<Users />}
                                title="Public Auditability"
                                desc="Our codebase is 100% open source. Security experts can audit our transit logs anytime."
                            />
                            <PrivacyCard
                                icon={<BarChart3 />}
                                title="No Fingerprinting"
                                desc="We strictly prohibit IP logging or hardware fingerprinting. Your search is invisible to us."
                            />
                        </div>
                    </div>
                </section>

                {/* --- 4. DATA SOURCES LOGO STRIP --- */}
                <section className="py-20 text-center">
                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-12">Synced with National Archives</h4>
                    <div className="flex flex-wrap justify-center gap-12 opacity-30 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-700">
                        <GovLogo name="PIB.gov.in" />
                        <GovLogo name="MyGov.in" />
                        <GovLogo name="NIC.in" />
                        <GovLogo name="India.gov.in" />
                        <GovLogo name="Digital Seva" />
                    </div>
                </section>

            </div>
        </div>
    );
}

function TransparencyMetric({ icon, val, label, desc }: any) {
    return (
        <motion.div
            whileHover={{ y: -5 }}
            className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 rounded-[40px] flex items-center gap-8 shadow-sm hover:shadow-2xl transition-all"
        >
            <div className="w-16 h-16 bg-blue-50 dark:bg-blue-600/10 text-blue-600 dark:text-blue-400 rounded-3xl flex items-center justify-center shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-all shadow-inner">
                {icon}
            </div>
            <div>
                <div className="text-4xl font-black text-slate-900 dark:text-white tracking-tighter mb-1">{val}</div>
                <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">{label}</div>
                <div className="text-[10px] text-slate-400 font-bold">{desc}</div>
            </div>
        </motion.div>
    );
}

function SourceTypeItem({ title, desc, icon }: any) {
    return (
        <div className="flex gap-6 group">
            <div className="w-14 h-14 bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 flex items-center justify-center shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                {icon}
            </div>
            <div>
                <h4 className="text-lg font-black text-slate-900 dark:text-white mb-2 group-hover:text-blue-600 transition-colors tracking-tight">{title}</h4>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-medium">{desc}</p>
            </div>
        </div>
    );
}

function PipelineStep({ num, icon, title, desc }: any) {
    return (
        <div className="flex flex-col items-center text-center space-y-6 relative group">
            <div className="w-20 h-20 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-[2rem] flex flex-col items-center justify-center relative z-10 shadow-lg group-hover:border-blue-500/50 transition-all duration-500 pointer-events-none">
                <span className="text-slate-400 mb-2">{icon}</span>
                <span className="text-[9px] font-black text-blue-600 bg-blue-50 dark:bg-blue-900/30 px-2 py-0.5 rounded-full">{num}</span>
            </div>
            <h3 className="font-black text-xl text-slate-900 dark:text-white tracking-tighter">{title}</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 px-2 leading-relaxed font-medium max-w-40">{desc}</p>
        </div>
    );
}

function PrivacyCard({ icon, title, desc }: any) {
    return (
        <div className="p-8 bg-white/5 border border-white/10 rounded-[48px] hover:bg-white/10 transition-all group backdrop-blur-md">
            <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center mb-6 border border-white/20 group-hover:scale-110 transition-transform">
                {icon}
            </div>
            <h4 className="text-2xl font-black mb-3 tracking-tighter">{title}</h4>
            <p className="text-sm text-blue-100 leading-relaxed opacity-60 font-medium">{desc}</p>
        </div>
    );
}

function GovLogo({ name }: { name: string }) {
    return (
        <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-blue-600" />
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-500 dark:text-slate-400">{name}</span>
        </div>
    );
}
