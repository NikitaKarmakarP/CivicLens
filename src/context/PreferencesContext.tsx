'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Theme = 'light' | 'dark';
type FontSize = 'standard' | 'large' | 'extra-large';
type Language = 'EN' | 'HI' | 'BN';

type PreferencesContextType = {
    isLowBandwidth: boolean;
    toggleLowBandwidth: () => void;
    theme: Theme;
    setTheme: (theme: Theme) => void;
    isHighContrast: boolean;
    toggleHighContrast: () => void;
    isReducedMotion: boolean;
    toggleReducedMotion: () => void;
    fontSize: FontSize;
    setFontSize: (size: FontSize) => void;
    language: Language;
    setLanguage: (lang: Language) => void;
};

const PreferencesContext = createContext<PreferencesContextType | undefined>(undefined);

export function PreferencesProvider({ children }: { children: ReactNode }) {
    const [isLowBandwidth, setIsLowBandwidth] = useState(false);
    const [theme, setTheme] = useState<Theme>('light');
    const [isHighContrast, setIsHighContrast] = useState(false);
    const [isReducedMotion, setIsReducedMotion] = useState(false);
    const [fontSize, setFontSize] = useState<FontSize>('standard');
    const [language, setLanguage] = useState<Language>('EN');

    // Persist and Apply settings
    useEffect(() => {
        const saved = localStorage.getItem('civiclens-prefs');
        if (saved) {
            const parsed = JSON.parse(saved);
            setIsLowBandwidth(parsed.isLowBandwidth ?? false);
            setTheme(parsed.theme ?? 'light');
            setIsHighContrast(parsed.isHighContrast ?? false);
            setIsReducedMotion(parsed.isReducedMotion ?? false);
            setFontSize(parsed.fontSize ?? 'standard');
            setLanguage(parsed.language ?? 'EN');
        }
    }, []);

    useEffect(() => {
        const prefs = { isLowBandwidth, theme, isHighContrast, isReducedMotion, fontSize, language };
        localStorage.setItem('civiclens-prefs', JSON.stringify(prefs));

        // Apply classes to document
        document.documentElement.setAttribute('data-theme', theme);
        document.documentElement.setAttribute('data-reduced-motion', isReducedMotion.toString());

        if (isHighContrast) document.documentElement.classList.add('high-contrast');
        else document.documentElement.classList.remove('high-contrast');

        if (isLowBandwidth) document.documentElement.classList.add('low-bandwidth-mode');
        else document.documentElement.classList.remove('low-bandwidth-mode');

        // Apply font size
        document.documentElement.classList.remove('font-size-lg', 'font-size-xl');
        if (fontSize === 'large') document.documentElement.classList.add('font-size-lg');
        if (fontSize === 'extra-large') document.documentElement.classList.add('font-size-xl');

    }, [isLowBandwidth, theme, isHighContrast, isReducedMotion, fontSize, language]);

    const toggleLowBandwidth = () => setIsLowBandwidth(prev => !prev);
    const toggleHighContrast = () => setIsHighContrast(prev => !prev);
    const toggleReducedMotion = () => setIsReducedMotion(prev => !prev);

    return (
        <PreferencesContext.Provider value={{
            isLowBandwidth, toggleLowBandwidth,
            theme, setTheme,
            isHighContrast, toggleHighContrast,
            isReducedMotion, toggleReducedMotion,
            fontSize, setFontSize,
            language, setLanguage
        }}>
            {children}
        </PreferencesContext.Provider>
    );
}

export function usePreferences() {
    const context = useContext(PreferencesContext);
    if (context === undefined) {
        throw new Error('usePreferences must be used within a PreferencesProvider');
    }
    return context;
}
