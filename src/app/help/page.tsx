'use client';

import { motion, AnimatePresence } from 'framer-motion';
import {
    Search, HelpCircle, MessageSquare, BookOpen,
    Shield, Zap, Globe, Phone, FileText,
    ArrowRight, ChevronRight, PlayCircle, Users,
    X, Sparkles, AlertCircle, Info, ChevronDown
} from 'lucide-react';
import { useState, useMemo } from 'react';
import Link from 'next/link';

const FAQ_DATA = [
    {
        category: "Eligibility & Matching",
        icon: <Zap className="text-orange-500" />,
        questions: [
            { q: "How accurate is the eligibility checker?", a: "Our engine is verified against official 2026 gazette notifications with 99.4% accuracy. However, final determination is always made by the respective nodal ministry." },
            { q: "What if I am eligible but rejected?", a: "Rejections often happen due to minor document discrepancies. Use our 'Document Helper' to verify your certificates before re-applying." },
            { q: "Adding family members to profile", a: "You can add up to 6 family members in your 'Persona' settings to check household-level eligibility for schemes like PMAY or Ration cards." }
        ]
    },
    {
        category: "Technical Issues",
        icon: <Shield className="text-blue-500" />,
        questions: [
            { q: "Website not loading on low data", a: "Enable 'Low-Bandwidth Mode' in the Accessibility Center. This disables all heavy imagery and uses optimized edge-caching." },
            { q: "Password reset & Profile recovery", a: "CivicLens is client-side first. If you lose your security key, recovery is only possible if you have your encrypted backup file (.civicbackup)." },
            { q: "Exporting my saved schemes", a: "Go to your Dashboard, click 'Applications', and select 'Export as PDF' or 'JSON' for official reference." }
        ]
    },
    {
        category: "Safety & Scams",
        icon: <AlertCircle className="text-red-500" />,
        questions: [
            { q: "How to identify fake gov websites?", a: "Always check for the .gov.in or .nic.in domain. Official portals will NEVER ask for your password or OTP via SMS." },
            { q: "Official agents vs Fraudulent middlemen", a: "Government applications are free. If someone asks for a 'convenience fee' or 'fast-track charge', they are likely a scammer." }
        ]
    }
];

export default function HelpCenterPage() {
    const [searchQuery, setSearchQuery] = useState('');
    const [openIndex, setOpenIndex] = useState<string | null>(null);

    const filteredFaqs = useMemo(() => {
        if (!searchQuery) return FAQ_DATA;
        return FAQ_DATA.map(cat => ({
            ...cat,
            questions: cat.questions.filter(q =>
                q.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
                q.a.toLowerCase().includes(searchQuery.toLowerCase())
            )
        })).filter(cat => cat.questions.length > 0);
    }, [searchQuery]);

    const toggleOpen = (cat: string, qIdx: number) => {
        const id = `${cat}-${qIdx}`;
        setOpenIndex(openIndex === id ? null : id);
    };

    return (
        <div className="min-h-screen bg-white dark:bg-[#0B0F1A] transition-colors duration-500">

            {/* --- PREMIUM HERO --- */}
            <section className="relative pt-32 pb-20 px-4 bg-slate-50 dark:bg-slate-900/40 border-b border-slate-100 dark:border-slate-800 overflow-hidden">
                <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-600/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-emerald-600/10 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/2 pointer-events-none" />

                <div className="container mx-auto max-w-5xl relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 font-bold text-xs uppercase tracking-widest mb-8 border border-blue-100 dark:border-blue-800"
                    >
                        <sparkles className="p-0.5" /> AI-Powered Support
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-8xl font-black text-slate-900 dark:text-white tracking-tighter mb-8 leading-[0.9]"
                    >
                        Citizen <br />
                        <span className="text-blue-600 italic">Support Hub.</span>
                    </motion.h1>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="max-w-3xl mx-auto relative group mt-12"
                    >
                        <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-[35px] blur opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200" />
                        <div className="relative">
                            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400" size={24} />
                            {searchQuery && (
                                <button
                                    onClick={() => setSearchQuery('')}
                                    className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-400 hover:text-blue-600 transition-colors"
                                >
                                    <X size={20} />
                                </button>
                            )}
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Search 'eligibility accuracy', 'scams', or 'document fix'..."
                                className="w-full pl-16 pr-16 py-7 rounded-[32px] bg-white dark:bg-slate-900 text-lg text-slate-900 dark:text-white shadow-2xl outline-none focus:ring-4 focus:ring-blue-600/10 transition-all font-medium border border-slate-100 dark:border-slate-800"
                            />
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* --- ACTION GRID --- */}
            <section className="py-24 px-4">
                <div className="container mx-auto max-w-6xl">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
                        <QuickAction
                            icon={<Zap />}
                            title="Get Started"
                            desc="New to CivicLens? Basic setup."
                            href="/guides"
                        />
                        <QuickAction
                            icon={<FileText className="text-blue-500" />}
                            title="Document Guide"
                            desc="Correcting paperwork issues."
                            href="/docs"
                        />
                        <QuickAction
                            icon={<Phone className="text-emerald-500" />}
                            title="Helplines"
                            desc="Direct gov assistance lines."
                            href="/emergency"
                        />
                        <QuickAction
                            icon={<Sparkles className="text-purple-500" />}
                            title="AI Assistant"
                            desc="Contextual 24/7 scheme help."
                            href="/assistant"
                        />
                    </div>

                    {/* FAQ ACCORDION */}
                    <div className="space-y-16 max-w-4xl mx-auto">
                        {filteredFaqs.length > 0 ? (
                            filteredFaqs.map((cat, catIdx) => (
                                <div key={catIdx} className="space-y-6">
                                    <div className="flex items-center gap-4 px-2">
                                        <div className="w-10 h-10 rounded-2xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center">
                                            {cat.icon}
                                        </div>
                                        <h3 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight leading-none">{cat.category}</h3>
                                    </div>

                                    <div className="space-y-3">
                                        {cat.questions.map((q, qIdx) => (
                                            <div
                                                key={qIdx}
                                                className="bg-white dark:bg-slate-900/50 rounded-[32px] border border-slate-100 dark:border-slate-800 overflow-hidden transition-all"
                                            >
                                                <button
                                                    onClick={() => toggleOpen(cat.category, qIdx)}
                                                    className="w-full p-6 text-left flex justify-between items-center group"
                                                >
                                                    <span className="text-lg font-bold text-slate-900 dark:text-white tracking-tight group-hover:text-blue-600 transition-colors">
                                                        {q.q}
                                                    </span>
                                                    <div className={`shrink-0 w-10 h-10 rounded-xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center transition-transform duration-500 ${openIndex === `${cat.category}-${qIdx}` ? 'rotate-180 bg-blue-600 text-white' : 'text-slate-400 group-hover:bg-blue-50'}`}>
                                                        <ChevronDown size={20} />
                                                    </div>
                                                </button>
                                                <AnimatePresence>
                                                    {openIndex === `${cat.category}-${qIdx}` && (
                                                        <motion.div
                                                            initial={{ height: 0, opacity: 0 }}
                                                            animate={{ height: 'auto', opacity: 1 }}
                                                            exit={{ height: 0, opacity: 0 }}
                                                            className="px-6 pb-6 text-slate-500 dark:text-slate-400 font-medium leading-relaxed"
                                                        >
                                                            <div className="pt-2 border-t border-slate-50 dark:border-slate-800 mt-2">
                                                                {q.a}
                                                            </div>
                                                        </motion.div>
                                                    )}
                                                </AnimatePresence>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="text-center py-20 bg-slate-50 dark:bg-slate-900/40 rounded-[60px] border border-slate-100 dark:border-slate-800">
                                <div className="w-20 h-20 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <Info size={32} className="text-slate-400" />
                                </div>
                                <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-2">No matching questions</h3>
                                <p className="text-slate-500">Try searching with different keywords like 'Aadhaar' or 'Privacy'.</p>
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {/* --- CONTACT STRIP --- */}
            <section className="py-24 border-t border-slate-100 dark:border-slate-800">
                <div className="container mx-auto max-w-5xl px-4 text-center">
                    <div className="bg-slate-900 dark:bg-blue-900/20 rounded-[60px] p-16 text-white relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none group-hover:scale-110 transition-transform duration-1000">
                            <MessageSquare size={180} />
                        </div>
                        <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tighter">Still have questions?</h2>
                        <p className="text-slate-300 text-xl font-medium mb-12 max-w-xl mx-auto">
                            Our citizen response team answers 90% of queries within 2 hours.
                        </p>
                        <div className="flex flex-wrap justify-center gap-4">
                            <Link href="/feedback" className="px-10 py-5 bg-white text-slate-900 font-black rounded-2xl hover:bg-blue-50 transition-all flex items-center gap-2 text-sm uppercase tracking-widest shadow-2xl">
                                Contact Support <ArrowRight size={20} />
                            </Link>
                            <button className="px-10 py-5 bg-white/5 border border-white/10 text-white font-black rounded-2xl hover:bg-white/10 transition-all text-sm uppercase tracking-widest">
                                Live Chat (Citizen Bot)
                            </button>
                        </div>
                    </div>
                </div>
            </section>

        </div>
    );
}

function QuickAction({ icon, title, desc, href }: any) {
    return (
        <Link href={href} className="group h-full">
            <div className="bg-white dark:bg-slate-900 p-8 rounded-[40px] border border-slate-200 dark:border-slate-800 hover:border-blue-500/30 shadow-sm hover:shadow-2xl transition-all h-full">
                <div className="w-14 h-14 bg-slate-50 dark:bg-slate-800 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-all transform group-hover:rotate-6">
                    {icon}
                </div>
                <h3 className="text-xl font-black text-slate-900 dark:text-white mb-2 tracking-tight group-hover:text-blue-600 transition-colors">{title}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-medium">{desc}</p>
            </div>
        </Link>
    );
}
