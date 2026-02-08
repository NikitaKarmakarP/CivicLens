'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Menu, X, Search, Globe, Eye, User, ChevronDown,
    Shield, FileText, BarChart, Clock, Sparkles,
    Files, HelpCircle, MessageSquare, BookOpen,
    Accessibility, Zap, LayoutDashboard, Bookmark,
    Siren, Phone, MapPin, HeartPulse, AlertTriangle,
    Bell, Mic, Info, Github, Code, Newspaper,
    Video, Terminal, Fingerprint, Scale, Tooltip,
    History, TrendingUp, Download, CheckCircle,
    Monitor, Type, Sun, Moon, Volume2, Move
} from 'lucide-react';
import { usePreferences } from '@/context/PreferencesContext';

// --- Types & Data ---

interface NavItem {
    label: string;
    href: string;
    desc: string;
    icon: React.ElementType;
    badge?: string;
    disabled?: boolean;
    isExternal?: boolean;
    onClick?: () => void;
}

interface NavCategory {
    [key: string]: NavItem[];
}

const NAV_DATA: NavCategory = {
    Discover: [
        { label: 'Eligibility Checker', href: '/check-eligibility', desc: 'Personalized scheme matching', icon: Shield },
        { label: 'Schemes Explorer', href: '/schemes', desc: 'Browse 500+ government programs', icon: Search },
        { label: 'Compare Schemes', href: '/compare', desc: 'Analyze benefits side-by-side', icon: BarChart },
        { label: 'Recently Viewed', href: '/recent', desc: 'Resume your last search', icon: History },
        { label: 'Trending Schemes', href: '/trending', desc: 'Most applied this week', icon: TrendingUp, badge: 'Popular' },
    ],
    Tools: [
        { label: 'Deadline Tracker', href: '/deadlines', desc: 'Never miss an application date', icon: Clock },
        { label: 'AI Assistant', href: '/assistant', desc: 'Instant clarity on policy docs', icon: Sparkles, badge: 'New' },
        { label: 'Document Helper', href: '/docs', desc: 'Auto-verify required documents', icon: Files },
        { label: 'Quick Actions', href: '/actions', desc: 'Instant eligibility templates', icon: Zap },
        { label: 'Download Forms', href: '/downloads', desc: 'Offline-ready PDF applications', icon: Download },
    ],
    Accessibility: [
        { label: 'Accessibility Center', href: '/accessibility', desc: 'Adjust your reading experience', icon: Accessibility },
        { label: 'Low-Bandwidth Mode', href: '#', desc: 'Save data on slow connections', icon: Zap },
        { label: 'Font Size Controls', href: '#', desc: 'Make text easier to read', icon: Type },
        { label: 'High Contrast Mode', href: '#', desc: 'Improved visibility', icon: Eye },
        { label: 'Language: EN | HI | BN', href: '#', desc: 'Change interface language', icon: Globe },
    ],
    Community: [
        { label: 'Community Feedback', href: '/feedback', desc: 'Share your experience', icon: MessageSquare },
        { label: 'Help Center', href: '/help', desc: 'Support & Knowledge base', icon: HelpCircle },
        { label: 'Blog & Guides', href: '/blog', desc: 'In-depth articles & tutorials', icon: BookOpen },
        { label: 'Report an Issue', href: '/report', desc: 'Technical or data inaccuracies', icon: AlertTriangle },
        { label: 'Volunteer Info', href: '/volunteer', desc: 'Contribute to open governance', icon: HeartPulse },
    ],
    "Government": [
        { label: 'New Announcements', href: '/updates', desc: 'Latest scheme launches', icon: Newspaper },
        { label: 'Policy Changes', href: '/policies', desc: 'Impact of recent legislation', icon: Scale },
        { label: 'Official Notifications', href: '/notices', desc: 'Verified gov communications', icon: Info },
    ],
    Learn: [
        { label: 'How it Works', href: '/learn', desc: 'Civic literacy 101', icon: BookOpen },
        { label: 'App Walkthroughs', href: '/guides', desc: 'Step-by-step video tutorials', icon: Video },
        { label: 'Rejection Reasons', href: '/why-rejected', desc: 'Common application pitfalls', icon: AlertTriangle },
    ],
    Developers: [
        { label: 'Public APIs', href: '/api-docs', desc: 'Integrate civic data', icon: Terminal },
        { label: 'Open Data', href: '/data', desc: 'Raw datasets in JSON/CSV', icon: Code },
        { label: 'GitHub Repository', href: 'https://github.com/CivicLens', desc: 'Open source codebase', icon: Github, isExternal: true },
    ],
    Transparency: [
        { label: 'Data Sources', href: '/transparency#sources', desc: 'Where the data comes from', icon: CheckCircle },
        { label: 'Verification Process', href: '/transparency#process', desc: 'How we ensure accuracy', icon: Fingerprint },
        { label: 'Ethics & Privacy', href: '/ethics', desc: 'Our data commitments', icon: Shield },
    ]
};

const EMERGENCY_DATA: NavItem[] = [
    { label: 'Emergency Helplines', href: '/emergency/helplines', desc: '112, 108, 101, 181', icon: Phone },
    { label: 'Nearby Services', href: '/emergency/services', desc: 'Hospitals & Police', icon: MapPin },
    { label: 'Disaster Relief', href: '/emergency/disaster', desc: 'Flood & Heatwave help', icon: AlertTriangle },
    { label: 'Emergency Guidance', href: '/emergency/guides', desc: 'First-aid & safety protocols', icon: HeartPulse },
];

// --- Specialized Components ---

const Badge = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => (
    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${className}`}>
        {children}
    </span>
);

const SearchPalette = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
    const [query, setQuery] = useState('');
    useEffect(() => {
        const handleKeys = (e: KeyboardEvent) => {
            if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
                e.preventDefault();
                isOpen ? onClose() : null; // Handled by parent but good to have
            }
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleKeys);
        return () => window.removeEventListener('keydown', handleKeys);
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-gray-900/60 backdrop-blur-sm flex items-start justify-center pt-[10vh] px-4"
            onClick={onClose}
        >
            <motion.div
                initial={{ scale: 0.95, y: -20 }}
                animate={{ scale: 1, y: 0 }}
                className="bg-white dark:bg-[#1E1E1E] w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden"
                onClick={e => e.stopPropagation()}
            >
                <div className="p-4 border-b border-gray-100 dark:border-gray-800 flex items-center gap-3">
                    <Search className="text-gray-400" size={20} />
                    <input
                        autoFocus
                        placeholder="Search schemes, tools, or emergency help... (Press Esc to close)"
                        className="flex-1 bg-transparent border-none outline-none text-lg text-gray-900 dark:text-white"
                        value={query}
                        onChange={e => setQuery(e.target.value)}
                    />
                    <kbd className="hidden sm:inline-block px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded text-xs font-mono text-gray-500">ESC</kbd>
                </div>
                <div className="max-h-[60vh] overflow-y-auto p-4">
                    {query.length === 0 ? (
                        <div className="space-y-4">
                            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest pl-2">Recent Searches</h4>
                            <div className="space-y-1">
                                {['PM-Kisan Eligibility', 'Post-Matric Scholarship', '108 Ambulance'].map(s => (
                                    <button key={s} className="w-full text-left p-3 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-xl flex items-center gap-3 text-gray-700 dark:text-gray-300">
                                        <History size={16} className="text-gray-400" /> {s}
                                    </button>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <div className="text-center py-12 text-gray-500">
                            No results found for "{query}". Try searching for generic terms like "Education" or "Health".
                        </div>
                    )}
                </div>
                <div className="p-4 bg-gray-50 dark:bg-gray-800/50 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between text-[10px] text-gray-400 uppercase tracking-widest font-bold">
                    <span>↑↓ to navigate</span>
                    <span>↵ to select</span>
                </div>
            </motion.div>
        </motion.div>
    );
};

// --- Main Navbar Component ---

export default function Navbar() {
    const {
        theme, setTheme,
        isHighContrast, toggleHighContrast,
        isLowBandwidth, toggleLowBandwidth,
        fontSize, setFontSize,
        language, setLanguage,
        isReducedMotion, toggleReducedMotion
    } = usePreferences();

    const [isMobileOpen, setIsMobileOpen] = useState(false);
    const [isPaletteOpen, setIsPaletteOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [lastFreshness] = useState('2 mins ago');
    const pathname = usePathname();
    const navRef = useRef<HTMLElement>(null);

    // Scroll handling
    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Meta+K shortcut
    useEffect(() => {
        const handleKeys = (e: KeyboardEvent) => {
            if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
                e.preventDefault();
                setIsPaletteOpen(true);
            }
        };
        window.addEventListener('keydown', handleKeys);
        return () => window.removeEventListener('keydown', handleKeys);
    }, []);

    return (
        <>
            <a href="#main-content" className="skip-link">Skip to main content</a>

            <header
                ref={navRef}
                className={`fixed top-0 left-0 right-0 z-[60] transition-all duration-300 border-b ${scrolled
                    ? 'bg-white/80 dark:bg-[#121212]/80 backdrop-blur-xl border-gray-100 dark:border-gray-800 shadow-lg'
                    : 'bg-white dark:bg-[#121212] border-transparent'
                    }`}
                style={{ height: 'var(--navbar-height)' }}
            >
                <div className="container mx-auto px-4 h-full flex items-center justify-between gap-4">

                    {/* LEFT: Branding */}
                    <div className="flex items-center gap-6 lg:gap-10 shrink-0">
                        <Link href="/" className="flex items-center gap-2.5 group relative">
                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                className="bg-blue-600 rounded-xl p-2 text-white shadow-lg shadow-blue-200 dark:shadow-none"
                            >
                                <Shield size={24} strokeWidth={2.5} />
                            </motion.div>
                            <div className="flex flex-col">
                                <span className="font-bold text-xl tracking-tight text-gray-900 dark:text-white">
                                    CivicLens
                                </span>
                                <div className="flex items-center gap-1.5 group/tooltip">
                                    <span className="text-[10px] uppercase tracking-wider text-gray-400 font-bold whitespace-nowrap hidden sm:block">
                                        Find Eligibility
                                    </span>
                                    <div className="relative cursor-help">
                                        <CheckCircle size={10} className="text-green-500" />
                                        <div className="absolute left-0 top-full mt-1 w-48 bg-gray-900 text-white text-[10px] p-2 rounded-lg opacity-0 invisible group-hover/tooltip:opacity-100 group-hover/tooltip:visible transition-all z-[70]">
                                            Verified public data sources (NIC, Dept. of Agriculture, Ministry of Finance)
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </Link>

                        {/* CENTER: PRIMARY NAV (Desktop Only) */}
                        <nav className="hidden xl:flex items-center gap-1 h-full">
                            {Object.entries({
                                Discover: NAV_DATA.Discover,
                                Tools: NAV_DATA.Tools,
                                Accessibility: [
                                    { label: 'Accessibility Center', href: '/accessibility', desc: 'Adjust your reading experience', icon: Accessibility },
                                    { label: 'Low-Bandwidth Mode', href: '#', desc: `Currently: ${isLowBandwidth ? 'High Performance' : 'Standard'}`, icon: Zap, onClick: toggleLowBandwidth, badge: isLowBandwidth ? 'ON' : 'OFF' },
                                    {
                                        label: 'Font Size Controls',
                                        href: '#',
                                        desc: `Make text easier to read (${fontSize})`,
                                        icon: Type,
                                        onClick: () => {
                                            if (fontSize === 'standard') setFontSize('large');
                                            else if (fontSize === 'large') setFontSize('extra-large');
                                            else setFontSize('standard');
                                        }
                                    },
                                    { label: 'High Contrast Mode', href: '#', desc: 'Improved visibility', icon: Eye, onClick: toggleHighContrast, badge: isHighContrast ? 'ON' : 'OFF' },
                                    {
                                        label: `Language: ${language}`,
                                        href: '#',
                                        desc: 'Change interface language',
                                        icon: Globe,
                                        onClick: () => {
                                            if (language === 'EN') setLanguage('HI');
                                            else if (language === 'HI') setLanguage('BN');
                                            else setLanguage('EN');
                                        }
                                    },
                                ],
                                Community: NAV_DATA.Community,
                                Government: NAV_DATA.Government,
                                Learn: NAV_DATA.Learn,
                                Developers: NAV_DATA.Developers,
                                Transparency: NAV_DATA.Transparency,
                            }).map(([category, items]) => (
                                <DesktopDropdown key={category} title={category} items={items as NavItem[]} />
                            ))}
                            <EmergencyDropdown items={EMERGENCY_DATA} />
                        </nav>
                    </div>

                    {/* RIGHT: Utility & Tools */}
                    <div className="flex items-center gap-2 md:gap-4">

                        {/* Global Search Interaction */}
                        <button
                            onClick={() => setIsPaletteOpen(true)}
                            className="hidden md:flex items-center gap-3 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 px-4 py-2 rounded-full transition-all group border border-transparent hover:border-gray-300 dark:hover:border-gray-600"
                        >
                            <Search size={16} className="text-gray-500" />
                            <span className="text-sm text-gray-400 font-medium pr-8">Search schemes...</span>
                            <kbd className="hidden lg:inline-block px-1.5 py-0.5 bg-white dark:bg-gray-900 rounded text-[10px] font-mono shadow-sm">⌘K</kbd>
                        </button>

                        {/* Quick Utility Icons */}
                        <div className="flex items-center gap-1 xs:gap-2">
                            <UtilityButton onClick={() => setIsPaletteOpen(true)} icon={<Mic size={18} />} label="Voice Search" className="md:hidden" />

                            <div className="hidden lg:flex items-center gap-1 border-r border-gray-200 dark:border-gray-800 pr-2 mr-1">
                                <UtilityButton
                                    icon={theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
                                    label="Toggle Theme"
                                    onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                                />
                                <UtilityButton
                                    icon={<Accessibility size={18} />}
                                    label="Accessibility Settings"
                                    onClick={toggleHighContrast}
                                    active={isHighContrast}
                                />
                            </div>

                            <div className="hidden sm:flex items-center gap-1">
                                <button
                                    className="px-3 py-1.5 text-xs font-bold rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors uppercase"
                                    onClick={() => {
                                        if (language === 'EN') setLanguage('HI');
                                        else if (language === 'HI') setLanguage('BN');
                                        else setLanguage('EN');
                                    }}
                                >
                                    {language}
                                </button>
                                <Link href="/saved" className="relative group">
                                    <UtilityButton icon={<Bookmark size={18} />} label="Saved Schemes" />
                                    <span className="absolute -top-1 -right-1 w-2 h-2 bg-blue-600 rounded-full border-2 border-white dark:border-[#121212] opacity-0 group-hover:opacity-100 transition-opacity" />
                                </Link>
                                <div className="relative group">
                                    <UtilityButton icon={<Bell size={18} />} label="Notifications" />
                                    <Badge className="absolute -top-0.5 -right-0.5 bg-red-600 text-white min-w-[14px]">3</Badge>
                                </div>
                            </div>

                            <Link href="/dashboard" className="hidden xs:flex">
                                <div className="p-1.5 bg-gray-100 dark:bg-gray-800 rounded-xl hover:ring-2 ring-blue-500/20 transition-all">
                                    <User size={20} className="text-gray-600 dark:text-gray-400" />
                                </div>
                            </Link>

                            {/* Status Indicator (Desktop Only) */}
                            <div className="hidden lg:flex flex-col items-end border-l border-gray-200 dark:border-gray-800 pl-4 ml-2">
                                <div className="flex items-center gap-1.5">
                                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                                    <span className="text-[9px] font-bold text-gray-500 uppercase tracking-tighter">System Live</span>
                                </div>
                                <span className="text-[8px] text-gray-400">Updated {lastFreshness}</span>
                            </div>
                        </div>

                        {/* Mobile Toggle */}
                        <button
                            className="xl:hidden p-2 text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-colors z-[70]"
                            onClick={() => setIsMobileOpen(!isMobileOpen)}
                            aria-label="Toggle Menu"
                        >
                            {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </header>

            {/* --- Mobile Sidebar --- */}
            <AnimatePresence>
                {isMobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: '100%' }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="fixed inset-0 bg-white dark:bg-[#121212] z-[55] pt-24 overflow-y-auto"
                    >
                        <div className="px-6 pb-32 space-y-8">
                            {/* Emergency Priority */}
                            <div className="bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/20 rounded-2xl p-4">
                                <h3 className="text-[10px] font-bold text-red-600 dark:text-red-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                                    <Siren size={14} className="animate-pulse" /> Urgent Services
                                </h3>
                                <div className="grid grid-cols-1 gap-1.5">
                                    {EMERGENCY_DATA.map(item => (
                                        <MobileLink key={item.label} item={item} isEmergency />
                                    ))}
                                    <a href="tel:112" className="flex items-center justify-center gap-2 w-full py-4 bg-red-600 text-white font-bold rounded-xl mt-3 shadow-lg shadow-red-200 dark:shadow-none">
                                        <Phone size={18} /> Call National Help 112
                                    </a>
                                </div>
                            </div>

                            {/* Nav Groups */}
                            {Object.entries({
                                ...NAV_DATA,
                                Accessibility: [
                                    { label: 'Accessibility Center', href: '/accessibility', desc: 'Adjust your reading experience', icon: Accessibility },
                                    { label: 'Low-Bandwidth Mode', href: '#', desc: `Currently: ${isLowBandwidth ? 'ON' : 'OFF'}`, icon: Zap, onClick: toggleLowBandwidth },
                                    {
                                        label: 'Font Size Controls',
                                        href: '#',
                                        desc: `Current: ${fontSize}`,
                                        icon: Type,
                                        onClick: () => {
                                            if (fontSize === 'standard') setFontSize('large');
                                            else if (fontSize === 'large') setFontSize('extra-large');
                                            else setFontSize('standard');
                                        }
                                    },
                                    { label: 'High Contrast Mode', href: '#', desc: 'Improved visibility', icon: Eye, onClick: toggleHighContrast },
                                    {
                                        label: `Language: ${language}`,
                                        href: '#',
                                        desc: 'Change interface language',
                                        icon: Globe,
                                        onClick: () => {
                                            if (language === 'EN') setLanguage('HI');
                                            else if (language === 'HI') setLanguage('BN');
                                            else setLanguage('EN');
                                        }
                                    },
                                ],
                            }).map(([category, items]) => (
                                <div key={category} className="space-y-4">
                                    <h3 className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest px-2">{category}</h3>
                                    <div className="grid grid-cols-1 gap-1">
                                        {(items as NavItem[]).map(item => (
                                            <MobileLink key={item.label} item={item} />
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* --- Mobile Bottom Bar --- */}
            <div className="fixed bottom-0 left-0 right-0 z-[60] bg-white/95 dark:bg-[#121212]/95 backdrop-blur-md border-t border-gray-100 dark:border-gray-800 xl:hidden px-4 md:px-12">
                <div className="h-16 flex items-center justify-between">
                    <BottomTab icon={<Siren size={20} />} label="Emergency" href="/emergency" color="text-red-600" />
                    <BottomTab icon={<Search size={20} />} label="Search" onClick={() => setIsPaletteOpen(true)} />
                    <BottomTab icon={<Bookmark size={20} />} label="Saved" href="/saved" />
                    <BottomTab icon={<Accessibility size={20} />} label="UI" onClick={toggleHighContrast} />
                    <BottomTab icon={<Bell size={20} />} label="Alerts" href="/updates" badge="3" />
                </div>
            </div>

            <SearchPalette isOpen={isPaletteOpen} onClose={() => setIsPaletteOpen(false)} />
        </>
    );
}

// --- Helper Components ---

function DesktopDropdown({ title, items }: { title: string, items: NavItem[] }) {
    const [isOpen, setIsOpen] = useState(false);
    const timeoutRef = useRef<NodeJS.Timeout | null>(null);

    const handleEnter = () => {
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
        setIsOpen(true);
    };

    const handleLeave = () => {
        timeoutRef.current = setTimeout(() => setIsOpen(false), 150);
    };

    return (
        <div
            className="relative h-full flex items-center"
            onMouseEnter={handleEnter}
            onMouseLeave={handleLeave}
            onFocus={handleEnter}
            onBlur={handleLeave}
        >
            <button
                aria-expanded={isOpen}
                aria-haspopup="true"
                className={`flex items-center gap-1 px-4 py-1.5 text-sm font-semibold transition-all rounded-full outline-none focus:ring-2 ring-blue-500/50 ${isOpen
                    ? 'text-blue-600 bg-blue-50 dark:bg-blue-900/20'
                    : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white'
                    }`}
            >
                {title}
                <ChevronDown size={14} className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 5, scale: 0.95 }}
                        className="absolute top-[80%] left-0 w-[320px] bg-white dark:bg-[#1E1E1E] rounded-2xl shadow-2xl border border-gray-100 dark:border-gray-800 p-2 mt-2"
                    >
                        <div className="grid grid-cols-1 gap-1">
                            {items.map(item => (
                                <DropdownItem key={item.label} item={item} />
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

function DropdownItem({ item }: { item: NavItem }) {
    const content = (
        <div className={`group/item flex items-start gap-3.5 p-3 rounded-xl transition-all ${item.disabled
            ? 'opacity-40 cursor-not-allowed'
            : 'hover:bg-gray-50 dark:hover:bg-gray-800/50'
            }`}>
            <div className="p-2.5 bg-gray-100 dark:bg-gray-800 rounded-lg group-hover/item:bg-blue-600 group-hover/item:text-white transition-colors">
                <item.icon size={18} />
            </div>
            <div className="flex-1 space-y-0.5">
                <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-gray-900 dark:text-white">{item.label}</span>
                    {item.badge && <Badge className="bg-blue-100 text-blue-600 dark:bg-blue-900/30">{item.badge}</Badge>}
                </div>
                <p className="text-[11px] text-gray-500 dark:text-gray-400 leading-snug">{item.desc}</p>
            </div>
        </div>
    );

    if (item.disabled) return content;

    if (item.onClick) {
        return (
            <button onClick={item.onClick} className="w-full text-left">
                {content}
            </button>
        );
    }

    return (
        <Link href={item.href} target={item.isExternal ? '_blank' : undefined} className="w-full">
            {content}
        </Link>
    );
}

function EmergencyDropdown({ items }: { items: NavItem[] }) {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div
            className="relative h-full flex items-center"
            onMouseEnter={() => setIsOpen(true)}
            onMouseLeave={() => setIsOpen(false)}
        >
            <button
                className="flex items-center gap-2 px-4 py-2 text-sm font-bold text-red-600 bg-red-50 dark:bg-red-900/10 rounded-full hover:bg-red-100 dark:hover:bg-red-900/20 transition-all border border-red-200 dark:border-red-900/30"
            >
                <Siren size={16} className="animate-pulse" />
                Emergency
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 5, scale: 0.95 }}
                        className="absolute top-[80%] right-0 w-[280px] bg-white dark:bg-[#1E1E1E] rounded-2xl shadow-2xl border-2 border-red-50 dark:border-red-900/20 p-2 mt-2"
                    >
                        <div className="p-2 mb-2 bg-red-600 text-white rounded-xl text-center">
                            <p className="text-[10px] font-bold uppercase tracking-widest opacity-80">Primary Helpline</p>
                            <p className="text-2xl font-black">112</p>
                        </div>
                        {items.map(item => (
                            <Link key={item.label} href={item.href}>
                                <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors">
                                    <div className="p-2 bg-red-100 dark:bg-red-900/30 text-red-600 rounded-lg">
                                        <item.icon size={18} />
                                    </div>
                                    <span className="text-sm font-bold text-red-900 dark:text-red-400">{item.label}</span>
                                </div>
                            </Link>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

function MobileLink({ item, isEmergency = false }: { item: NavItem, isEmergency?: boolean }) {
    const content = (
        <div className={`flex items-center gap-4 p-4 rounded-2xl transition-all ${isEmergency
            ? 'bg-white dark:bg-white/5 border border-red-100 dark:border-red-900/30'
            : 'hover:bg-gray-50 dark:hover:bg-white/5'
            } ${item.disabled ? 'opacity-40' : ''}`}>
            <div className={`p-3 rounded-xl ${isEmergency
                ? 'bg-red-100 text-red-600'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-600'
                }`}>
                <item.icon size={20} />
            </div>
            <div className="flex-1">
                <div className="flex items-center justify-between">
                    <span className={`font-bold ${isEmergency ? 'text-red-900 dark:text-red-400' : 'text-gray-900 dark:text-gray-100'
                        }`}>{item.label}</span>
                    {item.badge && <Badge className="bg-blue-100 text-blue-600">{item.badge}</Badge>}
                </div>
                <p className="text-xs text-gray-500">{item.desc}</p>
            </div>
        </div>
    );

    if (item.disabled) return content;

    if (item.onClick) {
        return (
            <button onClick={item.onClick} className="w-full text-left block">
                {content}
            </button>
        );
    }

    return <Link href={item.href} className="block">{content}</Link>;
}

function UtilityButton({ icon, label, onClick, className = "", active = false }: {
    icon: React.ReactNode,
    label: string,
    onClick?: () => void,
    className?: string,
    active?: boolean
}) {
    return (
        <button
            title={label}
            aria-label={label}
            onClick={onClick}
            className={`p-2 rounded-xl transition-all hover:bg-gray-100 dark:hover:bg-gray-800 flex items-center justify-center ${active ? 'text-blue-600 bg-blue-50 dark:bg-blue-900/20' : 'text-gray-500 dark:text-gray-400'
                } ${className}`}
        >
            {icon}
        </button>
    );
}

function BottomTab({ icon, label, href, onClick, color = "text-gray-500 dark:text-gray-400", badge }: {
    icon: React.ReactNode,
    label: string,
    href?: string,
    onClick?: () => void,
    color?: string,
    badge?: string
}) {
    const content = (
        <div className="flex flex-col items-center gap-1 min-w-[64px] relative">
            <div className={`${color} group-active:scale-90 transition-transform`}>
                {icon}
                {badge && <Badge className="absolute -top-1 right-2 bg-red-600 text-white min-w-[14px]">{badge}</Badge>}
            </div>
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">{label}</span>
        </div>
    );

    if (onClick) return <button onClick={onClick} className="group py-2">{content}</button>;
    return <Link href={href || '#'} className="group py-2">{content}</Link>;
}
