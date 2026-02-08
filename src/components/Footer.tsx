import Link from 'next/link';
import { Shield, Github, Twitter, Linkedin, Heart, ExternalLink } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 relative overflow-hidden">

            {/* Decorative Gradient Blob */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

            <div className="container mx-auto px-4 py-16 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">

                    {/* Brand Column */}
                    <div className="space-y-6">
                        <Link href="/" className="flex items-center gap-2 group w-fit">
                            <div className="bg-blue-600 rounded-lg p-1.5 text-white group-hover:bg-blue-500 transition-colors">
                                <Shield size={24} strokeWidth={2.5} />
                            </div>
                            <span className="font-bold text-xl tracking-tight text-white">
                                CivicLens
                            </span>
                        </Link>
                        <p className="text-slate-400 leading-relaxed max-w-xs text-sm">
                            Empowering citizens with intelligent access to government schemes and services.
                        </p>
                        <div className="flex gap-4">
                            <SocialLink href="https://twitter.com/CivicLens" icon={<Twitter size={18} />} label="Twitter" />
                            <SocialLink href="https://github.com/CivicLens" icon={<Github size={18} />} label="GitHub" />
                        </div>
                    </div>

                    {/* Platform Column */}
                    <div>
                        <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">Explore</h4>
                        <ul className="space-y-4">
                            <FooterLink href="/schemes">Schemes Explorer</FooterLink>
                            <FooterLink href="/check-eligibility">Eligibility Checker</FooterLink>
                            <FooterLink href="/compare">Compare Schemes</FooterLink>
                            <FooterLink href="/trending">Trending Now</FooterLink>
                            <FooterLink href="/recent">Recently Viewed</FooterLink>
                        </ul>
                    </div>

                    {/* Tools Column */}
                    <div>
                        <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">Tools</h4>
                        <ul className="space-y-4">
                            <FooterLink href="/assistant">AI Assistant</FooterLink>
                            <FooterLink href="/deadlines">Deadline Tracker</FooterLink>
                            <FooterLink href="/docs">Document Helper</FooterLink>
                            <FooterLink href="/actions">Quick Actions</FooterLink>
                            <FooterLink href="/downloads">Download Forms</FooterLink>
                        </ul>
                    </div>

                    {/* Support Column */}
                    <div>
                        <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">Support</h4>
                        <ul className="space-y-4">
                            <FooterLink href="/learn">How it Works</FooterLink>
                            <FooterLink href="/guides">Video Walkthroughs</FooterLink>
                            <FooterLink href="/why-rejected">Rejection Guide</FooterLink>
                            <FooterLink href="/blog">Blog & Guides</FooterLink>
                            <FooterLink href="/feedback">Feedback Hub</FooterLink>
                        </ul>
                    </div>

                    {/* Trust & Legal Column */}
                    <div>
                        <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">Trust</h4>
                        <ul className="space-y-4">
                            <FooterLink href="/ethics">Ethics & Privacy</FooterLink>
                            <FooterLink href="/transparency">Data Sources</FooterLink>
                            <FooterLink href="/accessibility">Accessibility Statement</FooterLink>
                            <FooterLink href="/ethics#commitments">Our Commitments</FooterLink>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
                    <div className="flex items-center gap-6">
                        <span>&copy; 2026 CivicLens. Open Source Project.</span>
                        <Link href="/ethics" className="hover:text-white transition-colors">Privacy Policy</Link>
                        <Link href="/terms" className="hover:text-white transition-colors">Terms</Link>
                    </div>
                    <div className="flex items-center gap-2">
                        <span>Built for Impact</span>
                        <Heart size={14} className="text-red-500 fill-red-500 animate-pulse" />
                        <span>Empowering Citizens Globally</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}

function FooterLink({ href, children, isExternal = false }: { href: string, children: React.ReactNode, isExternal?: boolean }) {
    return (
        <li>
            <Link
                href={href}
                target={isExternal ? "_blank" : undefined}
                className="text-slate-400 hover:text-blue-400 hover:translate-x-1 transition-all inline-flex items-center gap-1 text-sm"
            >
                {children}
                {isExternal && <ExternalLink size={12} className="opacity-50" />}
            </Link>
        </li>
    );
}

function SocialLink({ href, icon, label }: { href: string, icon: React.ReactNode, label: string }) {
    return (
        <Link
            href={href}
            className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-blue-600 hover:text-white transition-all transform hover:-translate-y-1"
            aria-label={label}
        >
            {icon}
        </Link>
    );
}
