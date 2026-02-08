'use client';

import { useState, useEffect } from 'react';

export default function LocationServices() {
    const [loading, setLoading] = useState(false);
    const [location, setLocation] = useState<{ lat: number, lng: number } | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [services, setServices] = useState<any[]>([]);

    const mockLocations = [
        { id: 1, name: 'District Social Welfare Office', type: 'Office', distance: '1.2 km', status: 'Open', color: 'green' },
        { id: 2, name: 'Common Service Centre (CSC)', type: 'Kiosk', distance: '0.8 km', status: 'Closing Soon', color: 'yellow' },
        { id: 3, name: 'Municipal Corporation HQ', type: 'Office', distance: '3.5 km', status: 'Open', color: 'green' },
        { id: 4, name: 'Aadhaar Seva Kendra', type: 'Services', distance: '2.1 km', status: 'Busy', color: 'red' },
    ];

    const handleLocate = () => {
        setLoading(true);
        setError(null);

        if (!navigator.geolocation) {
            setError("Geolocation is not supported by your browser");
            setLoading(false);
            return;
        }

        navigator.geolocation.getCurrentPosition(
            (position) => {
                setLocation({
                    lat: position.coords.latitude,
                    lng: position.coords.longitude
                });
                setLoading(false);
                // Simulate fetching nearby services
                setServices(mockLocations);

                // In reality, we would query the backend with lat/lng
                console.log(`Found location: ${position.coords.latitude}, ${position.coords.longitude}`);
            },
            () => {
                setError("Unable to retrieve your location");
                setLoading(false);
            }
        );
    };

    return (
        <div className="container mx-auto px-4 py-8 max-w-2xl">
            <div className="text-center mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Local Services 📍</h1>
                <p className="text-gray-500">Find government offices and help centers near you.</p>
            </div>

            {!location ? (
                <div className="text-center py-12 bg-blue-50 rounded-xl border border-blue-100">
                    <div className="text-5xl mb-4 animate-bounce">🌍</div>
                    <h3 className="font-bold text-xl mb-4 text-blue-900">Where are you?</h3>
                    <p className="text-blue-700 mb-6 max-w-sm mx-auto">
                        Sharing your location helps us show you the most relevant offices and schemes.
                    </p>
                    <button
                        onClick={handleLocate}
                        disabled={loading}
                        className="btn btn-primary px-8 py-3 rounded-full shadow-lg"
                    >
                        {loading ? 'Locating...' : 'Use My Current Location'}
                    </button>
                    {error && <p className="text-red-500 mt-4 text-sm">{error}</p>}
                </div>
            ) : (
                <div className="animate-fade-in">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="font-bold text-lg">Nearby in your district</h2>
                        <button
                            onClick={() => { setLocation(null); setServices([]); }}
                            className="text-sm text-blue-600 underline"
                        >
                            Change Location
                        </button>
                    </div>

                    <div className="grid grid-cols-1 gap-4">
                        {services.map(service => (
                            <div key={service.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex justify-between items-center hover:shadow-md transition-shadow">
                                <div className="flex gap-4 items-center">
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center bg-${service.color}-100 text-${service.color}-600 font-bold`}>
                                        {service.type[0]}
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-gray-900">{service.name}</h3>
                                        <div className="text-xs text-gray-500">{service.type} • {service.distance}</div>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <span className={`inline-block px-2 py-1 text-xs rounded-full font-semibold
                    ${service.status === 'Open' ? 'bg-green-100 text-green-700' :
                                            service.status === 'Busy' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'}
                  `}>
                                        {service.status}
                                    </span>
                                    <div className="mt-1">
                                        <button className="text-blue-600 text-xs font-semibold hover:underline">Get Directions →</button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-8 p-4 bg-gray-50 rounded-lg text-xs text-gray-500 text-center">
                        Locations are simulated for this demo.
                    </div>
                </div>
            )}
        </div>
    );
}
