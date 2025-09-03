import { useState } from "react";

import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Line,
    PieChart,
    Pie,
    Cell,
    Legend,
} from "recharts";

import DetailModal from "./DetailModal";
import { useNavigate } from "react-router-dom";

const productionData = [{
    month: "4月",
    value: 33.76,
    target: 35
}, {
    month: "5月",
    value: 36.85,
    target: 35
}, {
    month: "6月",
    value: 35.63,
    target: 36
}, {
    month: "7月",
    value: 40.81,
    target: 38
}, {
    month: "8月",
    value: 38.17,
    target: 40
}];

const productCategoryData = [{
    name: "原料药A",
    value: 45
}, {
    name: "原料药B",
    value: 30
}, {
    name: "原料药C",
    value: 15
}, {
    name: "其他",
    value: 10
}];

const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#6366f1"];

interface ProductionStatsProps {
    annualPlan: string;
    yesterdayTotal: string;
}

export default function ProductionStats(
    {
        annualPlan,
        yesterdayTotal
    }: ProductionStatsProps
) {
    const navigate = useNavigate();

    return (
         <div
            className="p-4 h-[320px]"
            style={{
                backgroundImage: "none"
            }}>
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-blue-300 font-semibold flex items-center gap-2">
                    <i className="fa fa-line-chart text-blue-400"></i>生产运营
                             </h2>
                <button
                    className="text-blue-400 hover:text-blue-300 text-xs bg-blue-900/30 hover:bg-blue-800/40 px-2 py-1 rounded transition-colors flex items-center gap-1"
                    onClick={() => navigate("/production-detail")}>查看详情 <i className="fa fa-angle-right"></i>
                </button>
            </div>
            <div className="grid grid-cols-2 gap-4 mb-6">
                <div
                    className="bg-slate-800/40 backdrop-blur-sm rounded-lg p-3 text-center border border-slate-700/50 hover:border-blue-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-blue-900/20 transform hover:-translate-y-0.5">
                    <div className="text-slate-400 text-sm mb-1">年度生产计划</div>
                    <div className="text-white text-xl font-bold">{annualPlan}</div>
                </div>
                <div
                    className="bg-slate-800/40 backdrop-blur-sm rounded-lg p-3 text-center border border-slate-700/50 hover:border-blue-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-blue-900/20 transform hover:-translate-y-0.5">
                    <div className="text-slate-400 text-sm mb-1">昨日生产总量</div>
                    <div className="text-green-400 text-xl font-bold">{yesterdayTotal}</div>
                </div>
            </div>
            <div className="mb-2 text-slate-400 text-sm flex items-center gap-1">
                <i className="fa fa-calendar-o text-blue-400"></i>月生产总量（万吨）
                        </div>
            <div
                className="h-40 bg-slate-800/20 backdrop-blur-sm rounded-lg p-2 border border-slate-700/30">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                        data={productionData}
                        margin={{
                            top: 5,
                            right: 5,
                            bottom: 5,
                            left: 0
                        }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                        <XAxis
                            dataKey="month"
                            tick={{
                                fill: "#94a3b8",
                                fontSize: 12
                            }}
                            axisLine={false}
                            tickLine={false} />
                        <YAxis 
                            tick={{ fill: "#94a3b8", fontSize: 11 }} 
                            axisLine={false} 
                            tickLine={false}
                            tickMargin={8}
                            domain={[0, "dataMax + 5"]}
                        />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: "#0f172a",
                                borderColor: "#3b82f6",
                                color: "white"
                            }}
                            formatter={value => [`${value} 万吨`, "产量"]} />
                        <defs>
                            <linearGradient id="colorProduction" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.8} />
                                <stop offset="100%" stopColor="#3b82f6" stopOpacity={0.4} />
                            </linearGradient>
                        </defs>
                        <Bar
                            dataKey="value"
                            radius={[4, 4, 0, 0]}
                            fill="url(#colorProduction)"
                            barSize={18}
                            name="实际产量"
                            animationDuration={1500} />
                        <Line
                            type="monotone"
                            dataKey="target"
                            stroke="#f59e0b"
                            strokeWidth={2}
                            dot={{
                                r: 4,
                                fill: "#f59e0b"
                            }}
                            name="目标产量"
                            animationDuration={1500} />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}