'use client';

import { RankedScheme } from '../utils/ranking';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Calendar, CheckCircle2, AlertCircle, Eye, ArrowRight } from 'lucide-react';

interface SchemeCardProps {
    scheme: RankedScheme;
    featured?: boolean;
}

export default function SchemeCard({ scheme, featured = false }: SchemeCardProps) {
    const isUrgent = new Date(scheme.deadline) > new Date() &&
        new Date(scheme.deadline) < new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            whileHover={{ y: -8, boxShadow: '0 20px 40px -15px rgba(0,0,0,0.1)' }}
            transition={{ duration: 0.3 }}
            className={`card relative overflow-hidden group 
        ${featured ? 'bg-gradient-to-br from-white to-blue-50 border-blue-100' : 'bg-white border-gray-100'}
        rounded-2xl shadow-sm border
      `}
        >
            {/* Decorative Blur */}
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob"></div>

            {/* Badges */}
            <div className="flex gap-2 mb-4 relative z-10">
                <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider
          ${isUrgent ? 'bg-red-50 text-red-600 ring-1 ring-red-100' : 'bg-green-50 text-green-600 ring-1 ring-green-100'}
        `}>
                    {isUrgent ? 'Expires Soon' : 'Active'}
                </span>
                {scheme.popularityScore > 90 && (
                    <span className="px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-orange-50 text-orange-600 ring-1 ring-orange-100 flex items-center gap-1">
                        🔥 Hot
                    </span>
                )}
            </div>

            <div className="relative z-10">
                <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-2 min-h-[3.5rem]">
                    {scheme.title}
                </h3>

                <div className="flex items-center gap-2 text-xs text-gray-500 mt-2 mb-4">
                    <span className="flex items-center gap-1">
                        <Calendar size={12} /> {new Date(scheme.deadline).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })}
                    </span>
                    <span>•</span>
                    <span>{scheme.region}</span>
                </div>

                <p className="text-sm text-gray-600 line-clamp-2 mb-4 min-h-[2.5rem]">
                    {scheme.description}
                </p>

                {/* Benefits Grid */}
                <div className="bg-gray-50/80 rounded-lg p-3 mb-4 backdrop-blur-sm">
                    <div className="flex flex-col gap-2">
                        {scheme.benefits?.slice(0, 2).map((benefit, idx) => (
                            <div key={idx} className="flex items-start gap-2 text-xs text-gray-700">
                                <CheckCircle2 size={12} className="text-green-500 mt-0.5 shrink-0" />
                                <span className="line-clamp-1">{benefit}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-gray-100/50">
                    <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-[10px] font-bold">
                            {scheme.popularityScore}%
                        </div>
                        <span className="text-[10px] text-gray-400 font-medium uppercase">Match Score</span>
                    </div>

                    <Link href={`/schemes/${scheme.id}`}>
                        <motion.button
                            whileHover={{ x: 2 }}
                            className="text-sm font-semibold text-blue-600 flex items-center gap-1 hover:text-blue-700"
                        >
                            View <ArrowRight size={14} />
                        </motion.button>
                    </Link>
                </div>
            </div>
        </motion.div>
    );
}
