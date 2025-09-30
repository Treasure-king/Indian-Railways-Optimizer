"use client";

import { useState, useEffect } from 'react';
import { demoTrainData, demoTimeData } from '../../utils/demoData';
import { FiBarChart2, FiUsers, FiActivity, FiAlertCircle } from 'react-icons/fi';
import {
    PieChart, Pie, Cell, ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
    ComposedChart, Area, Bar, BarChart, RadialBarChart, RadialBar, ScatterChart, Scatter
} from 'recharts';

const COLORS = ['#F97316', '#223D77', '#10B981']; // Orange, Deep Blue, Green

export default function TrainAnalytics() {
    const [weather, setWeather] = useState<string>('Clear');
    const [trainData, setTrainData] = useState(demoTrainData);
    const [timeData, setTimeData] = useState(demoTimeData);

    useEffect(() => {
        let modifiedData = [...demoTrainData];
        if (weather === 'Rain') {
            modifiedData = modifiedData.map((train) => ({
                ...train,
                delay: train.delay + 3,
                speed: train.speed * 0.8,
            }));
        } else if (weather === 'Fog') {
            modifiedData = modifiedData.map((train) => ({
                ...train,
                delay: train.delay + 5,
                speed: train.speed * 0.7,
            }));
        }
        setTrainData(modifiedData);
    }, [weather]);

    const totalTrains = trainData.length;
    const avgSpeed = trainData.reduce((sum, train) => sum + train.speed, 0) / totalTrains;
    const avgDelay = trainData.reduce((sum, train) => sum + train.delay, 0) / totalTrains;

    const trainTypeData = [
        { name: 'Express', value: trainData.filter((t) => t.type === 'Express').length },
        { name: 'Local', value: trainData.filter((t) => t.type === 'Local').length },
        { name: 'Freight', value: trainData.filter((t) => t.type === 'Freight').length },
    ];

    const passengerLoadData = trainData.map((train) => ({
        id: train.id,
        capacity: train.capacity,
        passengersOnboard: train.passengersOnboard,
    }));

    const speedVsDelayData = trainData.map((train) => ({
        id: train.id,
        speed: train.speed,
        delay: train.delay,
        type: train.type,
    }));

    return (
        <div className="flex flex-col md:flex-row min-h-screen bg-gradient-to-b from-white via-white to-white/90 text-black">
            {/* Sidebar */}
            <aside className="w-full md:w-72 lg:w-80 bg-white/70 backdrop-blur-md px-6 py-18 space-y-6 border-b md:border-b-0 md:border-r border-[#223D77] shadow-md">
                <h2 className="text-2xl font-bold text-[#FB792B]">🚉 Train Analytics</h2>

                <div>
                    <label className="block mb-1 text-sm">🌦 Weather</label>
                    <select
                        className="w-full p-2 bg-transparent border rounded"
                        value={weather}
                        onChange={(e) => setWeather(e.target.value)}
                    >
                        <option>Clear</option>
                        <option>Rain</option>
                        <option>Fog</option>
                    </select>
                </div>

                <div className="flex flex-col items-center gap-3 text-sm">
                    <div className="bg-[#223D77]/90 text-white px-3 py-2 rounded w-full shadow text-center">
                        🚆 Total Trains: <strong>{totalTrains}</strong>
                    </div>
                    <div className="bg-emerald-600/90 text-white px-3 py-2 rounded w-full shadow text-center">
                        ⚡ Avg Speed: <strong>{avgSpeed.toFixed(1)} km/h</strong>
                    </div>
                    <div className="bg-yellow-500/90 text-white px-3 py-2 rounded w-full shadow text-center">
                        ⏱ Avg Delay: <strong>{avgDelay.toFixed(1)} min</strong>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 px-4 sm:px-6 lg:px-10 py-18 space-y-10">
                {/* KPI Section */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Train Type Pie Chart */}
                    <div className="bg-white/60 p-4 md:p-6 rounded-lg shadow-md hover:scale-[1.02] transition-transform">
                        <h3 className="text-lg font-bold flex items-center gap-2 text-[#FB792B]"><FiBarChart2 /> Train Type Distribution</h3>
                        <ResponsiveContainer width="100%" height={250}>
                            <PieChart>
                                <Pie data={trainTypeData} dataKey="value" nameKey="name" outerRadius={80} label>
                                    {trainTypeData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                            </PieChart>
                        </ResponsiveContainer>
                    </div>

                    {/* Speed vs Delay Over Time */}
                    <div className="bg-white/60 p-4 md:p-6 rounded-lg shadow-md hover:scale-[1.02] transition-transform">
                        <h3 className="text-lg font-bold flex items-center gap-2 text-[#223D77]"><FiActivity /> Speed vs. Delay Over Time</h3>
                        <ResponsiveContainer width="100%" height={250}>
                            <LineChart data={timeData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="timestamp" />
                                <YAxis />
                                <Tooltip />
                                <Legend />
                                <Line type="monotone" dataKey="averageSpeed" stroke="#223D77" />
                                <Line type="monotone" dataKey="averageDelay" stroke="#F59E0B" />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>

                    {/* Passenger Load vs Capacity */}
                    <div className="bg-white/60 p-4 md:p-6 rounded-lg shadow-md hover:scale-[1.02] transition-transform">
                        <h3 className="text-lg font-bold flex items-center gap-2 text-emerald-500"><FiUsers /> Passenger Load vs Capacity</h3>
                        <ResponsiveContainer width="100%" height={250}>
                            <ComposedChart data={passengerLoadData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="id" />
                                <YAxis />
                                <Tooltip />
                                <Legend />
                                <Bar dataKey="capacity" barSize={20} fill="#223D77" />
                                <Line type="monotone" dataKey="passengersOnboard" stroke="#10B981" />
                            </ComposedChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Speed vs Delay by Train Type */}
                <div className="bg-white/60 p-4 md:p-6 rounded-lg shadow-md hover:scale-[1.01] transition-transform">
                    <h3 className="text-lg font-bold flex items-center gap-2 text-yellow-500"><FiAlertCircle /> Speed vs Delay by Train Type</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <ScatterChart>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="speed" name="Speed" unit="km/h" />
                            <YAxis dataKey="delay" name="Delay" unit="min" />
                            <Tooltip cursor={{ strokeDasharray: '3 3' }} />
                            <Legend />
                            <Scatter name="Express" data={speedVsDelayData.filter(t => t.type === 'Express')} fill="#F97316" />
                            <Scatter name="Local" data={speedVsDelayData.filter(t => t.type === 'Local')} fill="#223D77" />
                            <Scatter name="Freight" data={speedVsDelayData.filter(t => t.type === 'Freight')} fill="#10B981" />
                        </ScatterChart>
                    </ResponsiveContainer>
                </div>
            </main>
        </div>
    );
}
