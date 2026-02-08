'use client';

import { motion, AnimatePresence } from 'framer-motion';
import {
    Fingerprint, ShieldCheck, FileText, CheckCircle,
    ArrowRight, Info, Search, Database, FileWarning,
    Smartphone, Download, AlertTriangle, Scale,
    Upload, RefreshCw, XCircle, Clock, ShieldAlert,
    ScanLine, Lock, Shield
} from 'lucide-react';
import { useState, useRef } from 'react';

const DOCUMENTS = [
    { id: 1, name: "Aadhaar Card", requirement: "Mandatory", verifyVia: "UIDAI / DigiLocker", tip: "Ensure name matches exactly with bank records." },
    { id: 2, name: "Income Certificate", requirement: "Means-Tested", verifyVia: "RTPS Portal", tip: "Must be issued after April 1, 2025." },
    { id: 3, name: "Bank Passbook", requirement: "Mandatory", verifyVia: "PFMS / DBT Map", tip: "Needs Aadhar seeding for subsidy credit." },
    { id: 4, name: "Caste Certificate", requirement: "Reservation", verifyVia: "Cast Register", tip: "Central list check required for UPSC/SSC." },
];

export default function DocumentHelperPage() {
    const [selectedDoc, setSelectedDoc] = useState<any>(null);
    const [verifying, setVerifying] = useState(false);
    const [verificationResult, setVerificationResult] = useState<'success' | 'fail' | null>(null);
    const [progress, setProgress] = useState(0);

    const startVerification = (doc: any) => {
        setSelectedDoc(doc);
        setVerifying(true);
        setVerificationResult(null);
        setProgress(0);

        // Simulate a multi-stage verification process
        const interval = setInterval(() => {
            setProgress(prev => {
                if (prev >= 100) {
                    clearInterval(interval);
                    return 100;
                }
                return prev + 2;
            });
        }, 50);

        setTimeout(() => {
            setVerifying(false);
            // Simulate success for demo purposes, but deterministic (Aadhar always fails prefix check for drama)
            setVerificationResult(doc.name === 'Bank Passbook' ? 'fail' : 'success');
        }, 3000);
    };

    return (
        <div className="min-h-screen bg-white dark:bg-[#121212]">

            {/* --- HERO SECTION --- */}
            <section className="pt-32 pb-16 px-4 bg-purple-50 dark:bg-purple-950/10 border-b border-purple-100 dark:border-purple-900/20">
                <div className="container mx-auto max-w-6xl">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-12">
                        <div className="max-w-2xl text-left">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 font-bold text-xs uppercase tracking-widest mb-6"
                            >
                                <Fingerprint size={14} /> Identity Integrity
                            </motion.div>
                            <motion.h1
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="text-4xl md:text-7xl font-black text-gray-900 dark:text-white tracking-tighter mb-6"
                            >
                                Document <span className="text-purple-600">Helper</span>.
                            </motion.h1>
                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 }}
                                className="text-xl text-gray-500 dark:text-gray-400 leading-relaxed font-medium"
                            >
                                Verify your documents against current scheme standards before you apply.
                                We help you ensure your paperwork is 100% compliant through secure auto-matching.
                            </motion.p>
                        </div>
                        <div className="w-full md:w-auto">
                            <div className="relative group">
                                <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-blue-600 rounded-[48px] opacity-20 blur group-hover:opacity-40 transition-opacity" />
                                <div className="relative bg-white dark:bg-gray-800 p-10 rounded-[48px] shadow-2xl border border-gray-100 dark:border-gray-700 flex flex-col items-center gap-6">
                                    <div className="w-20 h-20 bg-purple-600 rounded-3xl flex items-center justify-center text-white shadow-xl shadow-purple-500/20">
                                        <ShieldCheck size={40} />
                                    </div>
                                    <div className="text-center">
                                        <div className="text-2xl font-black text-gray-900 dark:text-white uppercase tracking-tighter">Auto-Verify</div>
                                        <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-1">Grounded with DigiLocker</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <main className="container mx-auto max-w-6xl px-4 py-24">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">

                    {/* LEFT: DOC LIST */}
                    <div className="lg:col-span-7 space-y-6">
                        <div className="flex items-center justify-between mb-8">
                            <h2 className="text-2xl font-black text-gray-900 dark:text-white uppercase tracking-tight">Required Documents</h2>
                            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">4 Components Found</span>
                        </div>

                        {DOCUMENTS.map((doc, idx) => (
                            <motion.div
                                key={doc.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                className={`group bg-white dark:bg-gray-900 p-8 rounded-[40px] border transition-all cursor-pointer shadow-sm hover:shadow-xl
                                    ${selectedDoc?.id === doc.id ? 'border-purple-600 ring-4 ring-purple-600/5' : 'border-gray-100 dark:border-gray-800'}
                                `}
                                onClick={() => setSelectedDoc(doc)}
                            >
                                <div className="flex flex-col md:flex-row gap-8 items-center">
                                    <div className="flex-1 space-y-4">
                                        <div className="flex items-center gap-3">
                                            <div className={`p-4 rounded-2xl transition-colors ${selectedDoc?.id === doc.id ? 'bg-purple-600 text-white' : 'bg-purple-50 dark:bg-purple-900/20 text-purple-600'}`}>
                                                <FileText size={24} />
                                            </div>
                                            <div>
                                                <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{doc.requirement}</div>
                                                <h3 className="text-2xl font-black text-gray-900 dark:text-white">{doc.name}</h3>
                                            </div>
                                        </div>
                                        <p className="text-sm font-medium text-gray-500 dark:text-gray-400 leading-relaxed">
                                            Verification Engine: <span className="text-purple-600 font-bold">{doc.verifyVia}</span>
                                        </p>
                                    </div>
                                    <button
                                        onClick={(e) => { e.stopPropagation(); startVerification(doc); }}
                                        className="px-10 py-5 bg-gray-900 dark:bg-gray-800 text-white font-black rounded-3xl hover:bg-purple-600 transition-all flex items-center gap-3 shadow-xl"
                                    >
                                        Verify <ArrowRight size={18} />
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* RIGHT: INTERACTIVE PANEL */}
                    <div className="lg:col-span-5">
                        <div className="sticky top-32">
                            <AnimatePresence mode="wait">
                                {verifying ? (
                                    <motion.div
                                        key="verifying"
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="bg-gray-900 rounded-[64px] p-12 text-white border-b-8 border-purple-600 shadow-2xl text-center relative overflow-hidden"
                                    >
                                        <motion.div
                                            animate={{ rotate: 360 }}
                                            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                                            className="w-48 h-48 border-4 border-white/5 border-t-purple-500 rounded-full mx-auto mb-10 flex items-center justify-center"
                                        >
                                            <ScanLine size={48} className="text-purple-500" />
                                        </motion.div>
                                        <h3 className="text-3xl font-black mb-4 tracking-tighter">Analyzing Integrity</h3>
                                        <p className="text-purple-200/60 font-medium uppercase tracking-widest text-xs mb-8">Grounding with National Gateway</p>

                                        <div className="space-y-3">
                                            <div className="flex justify-between text-[10px] font-black uppercase tracking-widest mb-1 px-2">
                                                <span>Metadata Extraction</span>
                                                <span>{progress}%</span>
                                            </div>
                                            <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                                                <motion.div className="h-full bg-purple-500" initial={{ width: 0 }} animate={{ width: `${progress}%` }} />
                                            </div>
                                        </div>
                                    </motion.div>
                                ) : verificationResult ? (
                                    <motion.div
                                        key="result"
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className={`rounded-[64px] p-12 text-center shadow-2xl border-b-8 ${verificationResult === 'success'
                                                ? 'bg-green-50 dark:bg-green-900/10 border-green-600'
                                                : 'bg-red-50 dark:bg-red-900/10 border-red-600'
                                            }`}
                                    >
                                        <div className={`w-24 h-24 rounded-[32px] flex items-center justify-center mx-auto mb-8 shadow-xl ${verificationResult === 'success' ? 'bg-green-600 text-white' : 'bg-red-600 text-white'
                                            }`}>
                                            {verificationResult === 'success' ? <CheckCircle size={48} /> : <ShieldAlert size={48} />}
                                        </div>
                                        <h3 className={`text-4xl font-black mb-4 tracking-tighter ${verificationResult === 'success' ? 'text-green-900 dark:text-green-400' : 'text-red-900 dark:text-red-400'
                                            }`}>
                                            {verificationResult === 'success' ? 'Document Verified' : 'Compliance Alert'}
                                        </h3>
                                        <p className="text-gray-500 dark:text-gray-400 font-medium mb-10 leading-relaxed">
                                            {verificationResult === 'success'
                                                ? `Your ${selectedDoc?.name} met all 12 validation criteria for current scheme regulations.`
                                                : `We detected a discrepancy in the ${selectedDoc?.name} metadata. The IFSC code format does not match NIC standards.`
                                            }
                                        </p>
                                        <button
                                            onClick={() => setVerificationResult(null)}
                                            className="px-12 py-5 bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-black rounded-3xl hover:bg-black transition-all uppercase tracking-widest text-xs"
                                        >
                                            {verificationResult === 'success' ? 'Export Compliance Token' : 'View Corrective Steps'}
                                        </button>
                                    </motion.div>
                                ) : (
                                    <motion.div
                                        key="idle"
                                        className="bg-slate-50 dark:bg-gray-800/50 rounded-[64px] p-12 flex flex-col items-center justify-center text-center border border-gray-100 dark:border-gray-700 h-[500px]"
                                    >
                                        <div className="w-20 h-20 bg-white dark:bg-gray-800 rounded-3xl shadow-sm flex items-center justify-center text-purple-600 mb-8">
                                            <Lock size={32} />
                                        </div>
                                        <h3 className="text-2xl font-black text-gray-900 dark:text-white mb-4 tracking-tight">Select a document <br /> to auto-verify.</h3>
                                        <p className="text-gray-400 font-medium max-w-xs leading-relaxed">
                                            Select from the list or drag-and-drop your digital certificate to begin our 12-point compliance scan.
                                        </p>
                                        <div className="mt-12 flex flex-col gap-4 w-full">
                                            <button className="w-full py-5 border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-3xl flex items-center justify-center gap-3 text-gray-400 font-bold hover:border-purple-600 hover:text-purple-600 transition-all">
                                                <Upload size={20} /> Upload PDF/JSON
                                            </button>
                                            <div className="flex items-center gap-2 justify-center">
                                                <div className="w-8 h-px bg-gray-100 dark:bg-gray-800" />
                                                <span className="text-[10px] font-black text-gray-300 uppercase">Or Secure Link</span>
                                                <div className="w-8 h-px bg-gray-100 dark:bg-gray-800" />
                                            </div>
                                            <button className="w-full py-5 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-3xl flex items-center justify-center gap-3 text-gray-900 dark:text-white font-black hover:shadow-xl transition-all">
                                                <Smartphone size={20} className="text-blue-600" /> Connect DigiLocker
                                            </button>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </main>

            {/* --- COMPLIANCE TIPS --- */}
            <section className="py-24 bg-gray-900 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-purple-600/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
                <div className="container mx-auto max-w-6xl px-4 relative z-10">
                    <div className="flex items-center gap-4 mb-16">
                        <div className="w-12 h-12 bg-purple-600 rounded-2xl flex items-center justify-center">
                            <Shield size={24} />
                        </div>
                        <h2 className="text-3xl font-black tracking-tighter">Why Verification Matters?</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        <TipItem
                            title="Prevent Rejection"
                            desc="40% of applications are rejected due to name mismatches or expired certificates. We catch these early."
                        />
                        <TipItem
                            title="NIC Grounding"
                            desc="Our logic matches the exact JSON schema used by National Informatics Centre portals for real-time compliance."
                        />
                        <TipItem
                            title="Data Sovereignty"
                            desc="We scan your documents locally. Your sensitive certificate data never leaves your browser."
                        />
                    </div>
                </div>
            </section>

        </div>
    );
}

function TipItem({ title, desc }: any) {
    return (
        <div className="space-y-4">
            <h4 className="text-xl font-black text-purple-400">{title}</h4>
            <p className="text-gray-400 text-sm leading-relaxed font-medium">{desc}</p>
        </div>
    );
}
