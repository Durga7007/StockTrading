import React from 'react';
import {
    Area,
    AreaChart,
    CartesianGrid,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from 'recharts';

const StockChart = ({ data, symbol }) => {
    if (!data || data.length === 0) {
        return (
            <div className="flex h-[400px] items-center justify-center rounded-xl bg-gray-800 text-gray-500">
                No data available
            </div>
        );
    }

    return (
        <div className="rounded-xl bg-gray-800 p-6 shadow-lg border border-gray-700">
            <div className="mb-4 flex items-center justify-between">
                <h2 className="text-xl font-semibold text-white">{symbol} Price History</h2>
            </div>
            <div className="h-[400px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data}>
                        <defs>
                            <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
                        <XAxis
                            dataKey="Date"
                            stroke="#9ca3af"
                            tickFormatter={(str) => new Date(str).toLocaleDateString()}
                            minTickGap={30}
                        />
                        <YAxis stroke="#9ca3af" domain={['auto', 'auto']} />
                        <Tooltip
                            contentStyle={{ backgroundColor: '#1f2937', borderColor: '#374151', color: '#fff' }}
                            itemStyle={{ color: '#fff' }}
                            labelStyle={{ color: '#9ca3af' }}
                            formatter={(value) => [`$${value.toFixed(2)}`, 'Price']}
                            labelFormatter={(label) => new Date(label).toLocaleDateString()}
                        />
                        <Area
                            type="monotone"
                            dataKey="Close"
                            stroke="#3b82f6"
                            strokeWidth={2}
                            fillOpacity={1}
                            fill="url(#colorPrice)"
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default StockChart;
