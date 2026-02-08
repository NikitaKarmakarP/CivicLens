'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Check, ArrowRight, ShieldCheck, Info,
    UserCheck, MapPin, Landmark, Briefcase,
    Activity, ArrowLeft, Sparkles, Lock
} from 'lucide-react';

export default function EligibilityChecker() {
    const [step, setStep] = useState(1);
    const totalSteps = 3;
    const [formData, setFormData] = useState({
        age: '',
        state: '',
        income: '',
        category: '',
        occupation: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showResults, setShowResults] = useState(false);

    const handleNext = () => {
        if (step < totalSteps) setStep(step + 1);
        else handleSubmit();
    };

    const handleSubmit = () => {
        setIsSubmitting(true);
        setTimeout(() => {
            setIsSubmitting(false);
            setShowResults(true);
        }, 2000); // Simulate API call
    };

    const progress = (step / totalSteps) * 100;

    if (showResults) {
        return (
            <div className="min-h-screen bg-slate-50 dark:bg-[#121212] pt-32 pb-20 px-4">
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="container mx-auto max-w-2xl bg-white dark:bg-gray-900 rounded-[64px] p-12 md:p-20 text-center border border-gray-100 dark:border-gray-800 shadow-2xl relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
                        <Sparkles size={200} />
                    </div>

                    <div className="w-24 h-24 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-full flex items-center justify-center mx-auto mb-10 shadow-xl shadow-green-500/10">
                        <Check size={48} strokeWidth={3} />
                    </div>

                    <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mb-6 tracking-tighter">Matches Found!</h2>
                    <p className="text-xl text-gray-500 dark:text-gray-400 mb-12 leading-relaxed">
                        Based on your profile, we identified <span className="font-black text-blue-600">12 targeted schemes</span>
                        and <span className="font-black text-blue-600">4 regional subsidies</span> you are eligible for.
                    </p>

                    <div className="space-y-4">
                        <Link href="/schemes" className="block w-full py-6 bg-blue-600 text-white font-black rounded-3xl hover:bg-black transition-all shadow-xl shadow-blue-500/20 text-lg">
                            View Matched Schemes
                        </Link>
                        <button onClick={() => setShowResults(false)} className="text-gray-400 font-bold hover:text-blue-600 transition-colors py-4">
                            Refine My Answers
                        </button>
                    </div>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-[#121212] pt-32 pb-20 px-4">
            <div className="container mx-auto max-w-5xl">

                {/* Header */}
                <div className="text-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 font-bold text-xs uppercase tracking-widest mb-6 border border-blue-200 dark:border-blue-800"
                    >
                        <Lock size={14} /> 100% Client-Side Matching
                    </motion.div>
                    <h1 className="text-4xl md:text-7xl font-black text-gray-900 dark:text-white tracking-tighter mb-4">
                        Eligibility <span className="text-blue-600">Checker</span>.
                    </h1>
                    <p className="text-xl text-gray-500 dark:text-gray-400 font-medium">Fast, free, and mathematically precise.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

                    {/* LEFT: INFO */}
                    <div className="lg:col-span-4 space-y-8 hidden lg:block">
                        <div className="p-8 bg-blue-600 rounded-[48px] text-white shadow-2xl shadow-blue-500/20">
                            <h3 className="text-xl font-black mb-6">How it works</h3>
                            <div className="space-y-6">
                                <InfoStep num="1" title="Input Profile" desc="Provide basic demographic details." />
                                <InfoStep num="2" title="Local Match" desc="We run matching logic in your browser." />
                                <InfoStep num="3" title="Apply Direct" desc="Get verified links to official portals." />
                            </div>
                        </div>
                        <div className="p-8 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-[40px] flex items-center gap-4">
                            <ShieldCheck className="text-blue-600" />
                            <p className="text-sm font-bold text-gray-500 dark:text-gray-400 leading-tight">Your data never leaves this device.</p>
                        </div>
                    </div>

                    {/* RIGHT: FORM */}
                    <div className="lg:col-span-8">
                        <div className="bg-white dark:bg-gray-900 p-8 md:p-16 rounded-[48px] border border-gray-100 dark:border-gray-800 shadow-2xl relative overflow-hidden">

                            {/* Progress Ring / Line */}
                            <div className="w-full bg-slate-100 dark:bg-gray-800 h-2 rounded-full mb-12 overflow-hidden">
                                <motion.div
                                    className="bg-blue-600 h-full"
                                    initial={{ width: 0 }}
                                    animate={{ width: `${progress}%` }}
                                />
                            </div>

                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={step}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    className="space-y-10"
                                >
                                    {step === 1 && (
                                        <div className="space-y-10">
                                            <div className="space-y-6">
                                                <div className="flex items-center gap-3 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                                                    <MapPin size={14} /> Location Details
                                                </div>
                                                <select
                                                    className="w-full p-6 bg-slate-50 dark:bg-gray-800 border border-slate-100 dark:border-gray-700 rounded-3xl outline-none focus:ring-4 ring-blue-500/10 text-lg font-bold text-gray-900 dark:text-white appearance-none"
                                                    value={formData.state}
                                                    onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                                                >
                                                    <option value="">Select Resident State</option>
                                                    <option value="West Bengal">West Bengal</option>
                                                    <option value="Maharashtra">Maharashtra</option>
                                                    <option value="Karnataka">Karnataka</option>
                                                    <option value="Delhi">Delhi</option>
                                                </select>
                                            </div>
                                            <div className="space-y-6">
                                                <div className="flex items-center gap-3 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                                                    <Activity size={14} /> Demographics
                                                </div>
                                                <input
                                                    type="number"
                                                    placeholder="Enter Your Age (Years)"
                                                    className="w-full p-6 bg-slate-50 dark:bg-gray-800 border border-slate-100 dark:border-gray-700 rounded-3xl outline-none focus:ring-4 ring-blue-500/10 text-lg font-bold text-gray-900 dark:text-white"
                                                    value={formData.age}
                                                    onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                                                />
                                            </div>
                                        </div>
                                    )}

                                    {step === 2 && (
                                        <div className="space-y-8">
                                            <div className="flex items-center gap-3 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                                                <Landmark size={14} /> Economic Profile
                                            </div>
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                {['Below ₹1 Lakh', '₹1L - ₹3L', '₹3L - ₹5L', 'Above ₹5L'].map((opt) => (
                                                    <button
                                                        key={opt}
                                                        onClick={() => setFormData({ ...formData, income: opt })}
                                                        className={`p-6 rounded-[32px] border text-left font-black text-sm transition-all
                                                            ${formData.income === opt
                                                                ? 'bg-blue-600 border-blue-600 text-white shadow-xl shadow-blue-500/20'
                                                                : 'bg-slate-50 dark:bg-gray-800 border-slate-100 dark:border-gray-700 text-gray-500 hover:bg-white dark:hover:bg-gray-700'}
                                                        `}
                                                    >
                                                        {opt}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {step === 3 && (
                                        <div className="space-y-10">
                                            <div className="space-y-6">
                                                <div className="flex items-center gap-3 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                                                    <Briefcase size={14} /> Professional Status
                                                </div>
                                                <select
                                                    className="w-full p-6 bg-slate-50 dark:bg-gray-800 border border-slate-100 dark:border-gray-700 rounded-3xl outline-none focus:ring-4 ring-blue-500/10 text-lg font-bold text-gray-900 dark:text-white appearance-none"
                                                    value={formData.occupation}
                                                    onChange={(e) => setFormData({ ...formData, occupation: e.target.value })}
                                                >
                                                    <option value="">Select Occupation</option>
                                                    <option value="Student">Student</option>
                                                    <option value="Farmer">Farmer</option>
                                                    <option value="Self-Employed">Self-Employed / Business</option>
                                                    <option value="Unemployed">Unemployed</option>
                                                    <option value="Salaried">Salaried Employee</option>
                                                </select>
                                            </div>
                                            <div className="space-y-6">
                                                <div className="flex items-center gap-3 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                                                    <UserCheck size={14} /> Category (Optional)
                                                </div>
                                                <select
                                                    className="w-full p-6 bg-slate-50 dark:bg-gray-800 border border-slate-100 dark:border-gray-700 rounded-3xl outline-none focus:ring-4 ring-blue-500/10 text-lg font-bold text-gray-900 dark:text-white appearance-none"
                                                    value={formData.category}
                                                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                                >
                                                    <option value="">Select Category</option>
                                                    <option value="General">General</option>
                                                    <option value="OBC">OBC</option>
                                                    <option value="SC">SC</option>
                                                    <option value="ST">ST</option>
                                                </select>
                                            </div>
                                        </div>
                                    )}
                                </motion.div>
                            </AnimatePresence>

                            {/* Action Buttons */}
                            <div className="mt-16 pt-10 border-t border-slate-100 dark:border-gray-800 flex justify-between items-center">
                                {step > 1 ? (
                                    <button onClick={() => setStep(step - 1)} className="flex items-center gap-2 text-gray-400 font-black text-xs uppercase tracking-widest hover:text-blue-600 transition-colors">
                                        <ArrowLeft size={16} /> Back
                                    </button>
                                ) : (
                                    <div />
                                )}

                                <button
                                    onClick={handleNext}
                                    disabled={isSubmitting}
                                    className="px-10 py-5 bg-blue-600 text-white font-black rounded-[24px] shadow-xl shadow-blue-500/20 hover:bg-black transition-all flex items-center gap-3 disabled:opacity-50"
                                >
                                    {isSubmitting ? 'Processing Engine...' : (step === totalSteps ? 'Run Full Match' : 'Continue')}
                                    {!isSubmitting && <ArrowRight size={20} />}
                                </button>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}

function InfoStep({ num, title, desc }: any) {
    return (
        <div className="flex items-start gap-4">
            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-xs font-black border border-white/20 shrink-0">
                {num}
            </div>
            <div>
                <h4 className="font-bold text-white text-sm mb-1">{title}</h4>
                <p className="text-blue-100/60 text-[10px] font-medium uppercase tracking-widest leading-relaxed">{desc}</p>
            </div>
        </div>
    );
}
