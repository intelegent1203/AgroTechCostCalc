
import React from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts';

interface ResultsChartsProps {
    capexBreakdown: { name: string; value: number }[];
    savings: number;
    payback: number;
}

const COLORS = ['#FF8C00', '#4A5568', '#48BB78', '#A0AEC0', '#ED8936'];

const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
        if (label) {
             return (
                <div className="bg-white p-2 border border-gray-300 rounded shadow-lg">
                    <p className="label">{`${label} : ${new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(payload[0].value)}`}</p>
                </div>
            );
        }
        return (
            <div className="bg-white p-2 border border-gray-300 rounded shadow-lg">
                <p className="label">{`${payload[0].name} : ${new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(payload[0].value)} (${(payload[0].percent * 100).toFixed(0)}%)`}</p>
            </div>
        );
    }
    return null;
};


const ResultsCharts: React.FC<ResultsChartsProps> = ({ capexBreakdown, payback }) => {
    
    const paybackData = [{ name: "O'zini qoplash", yillar: payback }];

    return (
        <div className="w-full h-full">
            <div className="mb-8">
                <h4 className="text-lg font-semibold mb-2 text-gray-700">Boshlang'ich Xarajat Taqsimoti (CAPEX)</h4>
                <div style={{ width: '100%', height: 250 }}>
                    <ResponsiveContainer>
                        <PieChart>
                            <Pie
                                data={capexBreakdown}
                                cx="50%"
                                cy="50%"
                                labelLine={false}
                                outerRadius={80}
                                fill="#8884d8"
                                dataKey="value"
                                nameKey="name"
                            >
                                {capexBreakdown.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip content={<CustomTooltip />} />
                            <Legend />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>

            <div>
                <h4 className="text-lg font-semibold mb-2 text-gray-700">Investitsiyani Qoplash Muddati</h4>
                <div style={{ width: '100%', height: 150 }}>
                    <ResponsiveContainer>
                        <BarChart layout="vertical" data={paybackData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis type="number" unit=" yil"/>
                            <YAxis type="category" dataKey="name" width={100} />
                            <Tooltip cursor={{fill: 'rgba(255, 140, 0, 0.1)'}} formatter={(value: number) => `${value.toFixed(1)} yil`} />
                            <Bar dataKey="yillar" fill="#FF8C00" barSize={40}>
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};

export default ResultsCharts;
