'use client';

import { usePreferences } from '@/context/PreferencesContext';
import { Wifi, WifiOff } from 'lucide-react';

export default function LowBandwidthToggle() {
    const { isLowBandwidth, toggleLowBandwidth } = usePreferences();

    return (
        <button
            onClick={toggleLowBandwidth}
            className={`fixed bottom-4 right-4 z-50 p-3 rounded-full shadow-lg transition-all flex items-center gap-2 text-sm font-medium
        ${isLowBandwidth
                    ? 'bg-orange-100 text-orange-800 border-2 border-orange-300'
                    : 'bg-white text-gray-500 hover:bg-gray-50 border border-gray-200'}
      `}
            title={isLowBandwidth ? "Disable Low Bandwidth Mode" : "Enable Low Bandwidth Mode for faster loading"}
        >
            {isLowBandwidth ? <WifiOff size={18} /> : <Wifi size={18} />}
            <span className="hidden md:inline">{isLowBandwidth ? 'Low Bandwidth On' : 'High Speed'}</span>
        </button>
    );
}
