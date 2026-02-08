'use client';

export default function AdminDashboard() {
    const chartData = [80, 50, 60, 90, 45, 75, 55];
    const chartLabels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
                <div className="text-sm text-gray-500">Live Updates</div>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                {[
                    { label: 'Platform Traffic', value: '45.2K', change: '+12%', color: 'blue' },
                    { label: 'Schemes Applied', value: '8.4K', change: '+5%', color: 'green' },
                    { label: 'Doc Checks', value: '3.1K', change: '+22%', color: 'purple' },
                    { label: 'Avg Wait Time', value: '0.4s', change: '-10%', color: 'orange' },
                ].map((kpi, idx) => (
                    <div key={idx} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                        <div className="text-sm text-gray-500 mb-1">{kpi.label}</div>
                        <div className="text-2xl font-bold flex items-baseline gap-2">
                            {kpi.value}
                            <span className={`text-xs font-semibold px-2 py-0.5 rounded-full 
                ${kpi.change.startsWith('+') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}
              `}>
                                {kpi.change}
                            </span>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                {/* Mock Chart - Trending Schemes */}
                <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                    <h3 className="text-lg font-bold mb-6">User Activity (Last 7 Days)</h3>
                    <div className="h-64 flex items-end justify-between gap-2">
                        {chartData.map((val, idx) => (
                            <div key={idx} className="group relative w-full bg-gray-100 rounded-t-md hover:bg-blue-50 transition-colors flex flex-col justify-end">
                                <div
                                    className="w-full bg-blue-500 rounded-t-md transition-all duration-500 ease-out hover:bg-blue-600"
                                    style={{ height: `${val}%` }}
                                >
                                    {/* Tooltip */}
                                    <div className="opacity-0 group-hover:opacity-100 absolute -top-10 left-1/2 -translate-x-1/2 bg-black text-white text-xs px-2 py-1 rounded pointer-events-none transition-opacity">
                                        {val * 100} hits
                                    </div>
                                </div>
                                <div className="text-xs text-center text-gray-500 mt-2">{chartLabels[idx]}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Heatmap Simulation */}
                <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                    <h3 className="text-lg font-bold mb-6">Regional Demand Heatmap</h3>
                    <div className="grid grid-cols-4 gap-2 h-64 overflow-hidden">
                        {Array.from({ length: 16 }).map((_, i) => {
                            const opacity = Math.random() * 0.8 + 0.2;
                            return (
                                <div
                                    key={i}
                                    className="bg-blue-600 rounded-md hover:scale-95 transition-transform cursor-help"
                                    style={{ opacity: opacity }}
                                    title={`Density index: ${(opacity * 100).toFixed(0)}`}
                                ></div>
                            )
                        })}
                    </div>
                    <div className="flex justify-between mt-4 text-xs text-gray-400">
                        <span>Low Demand</span>
                        <span>High Demand</span>
                    </div>
                </div>

            </div>

            {/* Recent Alerts */}
            <div className="mt-8 bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                <h3 className="text-lg font-bold mb-4">System Alerts</h3>
                <div className="space-y-4">
                    <div className="flex items-center gap-3 p-3 bg-yellow-50 text-yellow-800 rounded-lg text-sm">
                        <span>⚠️</span>
                        <span>Unusually high traffic from West Bengal region (Target: Student Scholarship)</span>
                        <span className="ml-auto text-xs opacity-70">2 mins ago</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-green-50 text-green-800 rounded-lg text-sm">
                        <span>✅</span>
                        <span>System backup completed successfully.</span>
                        <span className="ml-auto text-xs opacity-70">1 hour ago</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
