'use client';

import { motion, AnimatePresence } from 'framer-motion';
import {
    Activity, Server, Database, Globe,
    CheckCircle2, AlertTriangle, Clock,
    Cpu, Zap, BarChart3, Fingerprint,
    ShieldCheck, RefreshCw, ChevronRight,
    ArrowUpRight, Info
} from 'lucide-react';
import { useState, useEffect } from 'react';

const SERVICES = [
    { id: 1, name: 'Schemes API', status: 'Operational', latency: '42ms', uptime: '99.98%', type: 'Core API' },
    { id: 2, name: 'Eligibility Engine', status: 'Operational', latency: '115ms', uptime: '99.95%', type: 'Logic' },
    { id: 3, name: 'Document Verification', status: 'Operational', latency: '34ms', uptime: '99.90%', type: 'AI Service' },
    { id: 4, name: 'Notification Service', status: 'Degraded', latency: '420ms', uptime: '98.50%', type: 'Async', alert: true },
    { id: 5, name: 'Localization CDN', status: 'Operational', latency: '18ms', uptime: '100.00%', type: 'Edge' },
];

export default function SystemStatus() {
    const [refreshing, setRefreshing] = useState(false);
    const [lastUpdated, setLastUpdated] = useState(new Date().toLocaleTimeString());

    const refreshSystems = () => {
        setRefreshing(true);
        setTimeout(() => {
            setRefreshing(false);
            setLastUpdated(new Date().toLocaleTimeString());
        }, 1500);
    };

    return (
        <div className="min-h-screen bg-white dark:bg-[#0B0F1A] pb-32">

            {/* --- HERO / STATUS HEADER --- */}
            <section className="pt-32 pb-20 px-4 bg-slate-50 dark:bg-slate-900/40 border-b border-slate-100 dark:border-slate-800 relative overflow-hidden text-center">
                <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-blue-100/30 dark:bg-blue-600/10 rounded-full blur-[120px] -translate-y-1/2 -translate-x-1/2 pointer-events-none" />

                <div className="container mx-auto max-w-5xl relative z-10">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 font-bold text-xs uppercase tracking-widest mb-8 border border-emerald-100 dark:border-emerald-800"
                    >
                        <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" /> Global Systems Healthy
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-8xl font-black text-slate-900 dark:text-white tracking-tighter mb-8"
                    >
                        Real-time <br />
                        <span className="text-blue-600 italic">Integrity.</span>
                    </motion.h1>

                    <p className="text-xl text-slate-500 dark:text-slate-400 font-medium max-w-2xl mx-auto leading-relaxed mb-12">
                        Transparency is at the heart of civic service. Monitor the operational health and latencies of our national digital corridors.
                    </p>

                    <div className="flex justify-center gap-4">
                        <button
                            onClick={refreshSystems}
                            disabled={refreshing}
                            className="px-8 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-black rounded-2xl hover:bg-slate-800 dark:hover:bg-slate-100 transition-all flex items-center gap-3 shadow-xl disabled:opacity-50"
                        >
                            <RefreshCw size={20} className={refreshing ? 'animate-spin' : ''} />
                            {refreshing ? 'Polling Hubs...' : 'Refresh Status'}
                        </button>
                    </div>

                    <div className="mt-8 text-xs font-black text-slate-400 uppercase tracking-widest">
                        Last Handshake: <span className="text-slate-900 dark:text-white">{lastUpdated}</span>
                    </div>
                </div>
            </section>

            {/* --- CORE METRICS --- */}
            <section className="py-20 px-4">
                <div className="container mx-auto max-w-6xl">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                        <StatusMetric
                            icon={<BarChart3 />}
                            label="Avg. Edge Latency"
                            val="84ms"
                            desc="Global distribution"
                        />
                        <StatusMetric
                            icon={<ShieldCheck />}
                            label="Security Audits"
                            val="Passed"
                            desc="Today 04:00 AM"
                            color="emerald"
                        />
                        <StatusMetric
                            icon={<Fingerprint />}
                            label="Data Anonymization"
                            val="Verified"
                            desc="K-Anonymity Factor"
                            color="indigo"
                        />
                    </div>

                    {/* SERVICES LIST */}
                    <div className="space-y-4">
                        <div className="flex items-center justify-between px-6 mb-6">
                            <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest">Active Corridors</h3>
                            <div className="text-[10px] font-black text-blue-600 bg-blue-50 dark:bg-blue-900/30 px-3 py-1 rounded-full uppercase tracking-widest">
                                Multi-Region Fallback Active
                            </div>
                        </div>

                        {SERVICES.map((service, idx) => (
                            <motion.div
                                key={service.id}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                viewport={{ once: true }}
                                className="group bg-white dark:bg-slate-900/50 p-8 rounded-[40px] border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-2xl transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-10"
                            >
                                <div className="flex items-center gap-8">
                                    <div className={`w-16 h-16 rounded-3xl flex items-center justify-center transition-all ${service.alert
                                            ? 'bg-orange-50 dark:bg-orange-900/20 text-orange-600 shadow-orange-100'
                                            : 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 shadow-emerald-100'
                                        } shadow-lg group-hover:scale-110`}>
                                        {service.alert ? <AlertTriangle size={28} /> : <CheckCircle2 size={28} />}
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-2 mb-1">
                                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{service.type}</span>
                                            <div className="w-1 h-1 rounded-full bg-slate-200" />
                                            <span className={`text-[10px] font-black uppercase tracking-widest ${service.alert ? 'text-orange-500' : 'text-emerald-500'}`}>
                                                {service.status}
                                            </span>
                                        </div>
                                        <h3 className="text-2xl font-black text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors tracking-tighter">
                                            {service.name}
                                        </h3>
                                    </div>
                                </div>

                                <div className="flex items-center gap-12 w-full md:w-auto">
                                    <MetricSub label="Latency" val={service.latency} />
                                    <MetricSub label="Uptime" val={service.uptime} />
                                    <div className="h-10 w-px bg-slate-100 dark:bg-slate-800 hidden md:block" />
                                    <button className="w-12 h-12 rounded-2xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-all">
                                        <ArrowUpRight size={20} />
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* INCIDENT HISTORY */}
                    <div className="mt-24 p-12 bg-slate-900 dark:bg-blue-900/10 rounded-[60px] border border-white/5 relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-12 opacity-5">
                            <Clock size={200} className="text-white" />
                        </div>
                        <h3 className="text-3xl font-black text-white mb-10 tracking-widest uppercase flex items-center gap-4">
                            <Clock className="text-blue-400" /> Operational History
                        </h3>

                        <div className="space-y-10 relative">
                            {/* History Line */}
                            <div className="absolute left-[7px] top-2 bottom-2 w-px bg-white/10" />

                            <HistoryItem
                                date="Feb 08, 2026"
                                status="Operational"
                                title="Scheduled Scaling Event"
                                desc="Provisioned additional edge compute nodes in South India region to handle PM-Kisan traffic spikes."
                            />
                            <HistoryItem
                                date="Feb 02, 2026"
                                status="Resolved"
                                title="Notification Pipeline Latency"
                                alert
                                desc="Investigation into SMS gateway delays. Root cause: Upstream provider maintenance. Mitigated with secondary carrier."
                            />
                        </div>
                    </div>
                </div>
            </section>

        </div>
    );
}

function StatusMetric({ icon, label, val, desc, color = "blue" }: any) {
    const colorClasses: any = {
        blue: "text-blue-600 bg-blue-50 dark:bg-blue-900/20",
        emerald: "text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20",
        indigo: "text-indigo-600 bg-indigo-50 dark:bg-indigo-900/20",
    };

    return (
        <div className="bg-white dark:bg-slate-900 p-8 rounded-[40px] border border-slate-100 dark:border-slate-800 shadow-sm flex items-center gap-6">
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${colorClasses[color]}`}>
                {icon}
            </div>
            <div>
                <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{label}</div>
                <div className="text-3xl font-black text-slate-900 dark:text-white tracking-tighter">{val}</div>
                <div className="text-xs font-medium text-slate-400">{desc}</div>
            </div>
        </div>
    );
}

function MetricSub({ label, val }: any) {
    return (
        <div className="space-y-1">
            <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{label}</div>
            <div className="text-sm font-black text-slate-900 dark:text-white font-mono">{val}</div>
        </div>
    );
}

function HistoryItem({ date, title, desc, alert }: any) {
    return (
        <div className="flex gap-8 items-start relative pl-10">
            <div className={`absolute left-0 top-1.5 w-4 h-4 rounded-full border-4 border-slate-900 dark:border-[#0B1221] z-10 ${alert ? 'bg-orange-500 shadow-[0_0_10px_rgba(249,115,22,0.5)]' : 'bg-blue-500'
                }`} />
            <div>
                <div className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-1">{date}</div>
                <h4 className="text-xl font-black text-white mb-2 tracking-tight">{title}</h4>
                <p className="text-slate-400 text-sm font-medium leading-relaxed max-w-2xl">{desc}</p>
            </div>
        </div>
    );
}
