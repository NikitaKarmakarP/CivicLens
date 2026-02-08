'use client';

import { motion } from 'framer-motion';
import { Scale, Shield, FileText, CheckCircle, Info, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function TermsPage() {
    return (
        <div className="min-h-screen bg-white dark:bg-[#121212] flex flex-col items-center py-24 px-4">

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="container max-w-4xl"
            >
                {/* Header */}
                <div className="text-center mb-16">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-lg text-gray-500 font-bold text-xs uppercase tracking-widest mb-6">
                        <Scale size={14} /> Legal Framework
                    </div>
                    <h1 className="text-4xl md:text-6xl font-black text-gray-900 dark:text-white mb-6">Terms of Service</h1>
                    <p className="text-gray-500 dark:text-gray-400">Last updated: February 08, 2026</p>
                </div>

                {/* Content */}
                <div className="bg-gray-50 dark:bg-gray-900 rounded-[40px] p-8 md:p-16 border border-gray-100 dark:border-gray-800 space-y-12">

                    <section className="space-y-4">
                        <h2 className="text-2xl font-black text-gray-900 dark:text-white flex items-center gap-3">
                            <Info className="text-blue-600" /> 1. Acceptance of Terms
                        </h2>
                        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                            By accessing CivicLens, you agree to be bound by these Terms of Service.
                            Our platform is an information aggregator designed to help citizens navigate
                            government schemes. We are not a government entity.
                        </p>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-black text-gray-900 dark:text-white flex items-center gap-3">
                            <Shield className="text-blue-600" /> 2. Data Sovereignty
                        </h2>
                        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                            We do not own your data. Any information you input for eligibility checks
                            is processed locally in your browser and is never stored on our servers
                            unless you explicitly opt-in for cross-device syncing.
                        </p>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-black text-gray-900 dark:text-white flex items-center gap-3">
                            <FileText className="text-blue-600" /> 3. Information Accuracy
                        </h2>
                        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                            While we strive for 100% accuracy through community verification and NIC data
                            scraping, citizens are advised to cross-verify all scheme details with
                            official government gazettes before applying.
                        </p>
                    </section>

                    <div className="pt-8 border-t border-gray-200 dark:border-gray-800 text-center">
                        <p className="text-sm text-gray-500 dark:text-gray-400 mb-8">
                            Have questions about our legal framework?
                        </p>
                        <Link href="/help" className="inline-flex items-center gap-2 font-bold text-blue-600 hover:gap-4 transition-all">
                            Visit Help Center <ArrowRight size={20} />
                        </Link>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
