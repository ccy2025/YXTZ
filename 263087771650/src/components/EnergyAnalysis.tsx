import { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell, Legend, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import DetailModal from './DetailModal';
import { useNavigate } from 'react-router-dom';

// 模拟能耗数据
const energyData = [
  { month: '1月', electricity: 280, water: 120, steam: 180 },
  { month: '2月', electricity: 260, water: 110, steam: 170 },
  { month: '3月', electricity: 310, water: 130, steam: 200 },
  { month: '4月', electricity: 340, water: 145, steam: 220 },
  { month: '5月', electricity: 360, water: 150, steam: 230 },
  { month: '6月', electricity: 330, water: 140, steam: 210 },
  { month: '7月', electricity: 380, water: 160, steam: 240 },
  { month: '8月', electricity: 390, water: 165, steam: 250 },
  { month: '9月', electricity: 350, water: 145, steam: 225 },
  { month: '10月', electricity: 320, water: 135, steam: 210 },
  { month: '11月', electricity: 300, water: 130, steam: 200 },
  { month: '12月', electricity: 310, water: 135, steam: 205 },
];

// 能耗占比数据
const energyDistributionData = [
  { name: '电力', value: 45 },
  { name: '蒸汽', value: 35 },
  { name: '水', value: 15 },
  { name: '其他', value: 5 },
];

// 设备能耗数据
const equipmentEnergyData = [
  { name: '反应釜', electricity: 35, water: 25, steam: 40 },
  { name: '分离设备', electricity: 25, water: 30, steam: 20 },
  { name: '干燥设备', electricity: 20, water: 15, steam: 30 },
  { name: '输送系统', electricity: 15, water: 20, steam: 5 },
  { name: '控制系统', electricity: 5, water: 10, steam: 5 },
];

// 颜色配置
const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#6366f1'];
const ENERGY_COLORS = {
  electricity: '#3b82f6',
  water: '#10b981',
  steam: '#f59e0b'
};

export default function EnergyAnalysis() {
  const navigate = useNavigate();

  return (
     <div className="bg-slate-900/70 border border-blue-800 rounded-lg p-4 shadow-lg shadow-blue-900/20 h-[320px]">
       <div className="flex justify-between items-center mb-4">
           <h2 className="text-white font-semibold flex items-center gap-2">
           <i className="fa fa-bolt"></i> 能耗分析
         </h2>
         <button 
             className="text-white hover:text-blue-300 text-xs bg-blue-900/30 hover:bg-blue-800/40 px-2 py-1 rounded transition-colors flex items-center gap-1"
           onClick={() => navigate('/energy-detail')}
         >
           查看详情 <i className="fa fa-angle-right"></i>
         </button>
       </div>
       
        <div className="h-52 relative">
         <ResponsiveContainer width="100%" height="100%">
           <LineChart data={energyData} margin={{ top: 5, right: 5, bottom: 5, left: 0 }}>
             <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
             <XAxis 
              dataKey="month" 
              tick={{ fill: '#94a3b8', fontSize: 11 }} 
              axisLine={false} 
              tickLine={false}
              tickMargin={10}
              angle={-45}
              textAnchor="end"
              height={30}
            />
            <YAxis 
              tick={{ fill: '#94a3b8', fontSize: 11 }} 
              axisLine={false} 
              tickLine={false}
              tickMargin={10}
  domain={[0, 400]}
  tickCount={6}
  width={40}
            />
            <Tooltip 
               contentStyle={{ backgroundColor: '#0f172a', borderColor: '#3b82f6', color: 'white' }}
               formatter={(value) => [`${value} 万kWh`, '能耗']}
             />
             <Line 
               type="monotone" 
               dataKey="electricity" 
               stroke="#3b82f6" 
               strokeWidth={2}
               dot={{ r: 3, fill: '#3b82f6', strokeWidth: 0 }}
               activeDot={{ r: 5, fill: '#3b82f6', strokeWidth: 0 }}
               name="电力"
               animationDuration={1500}
             />
           </LineChart>
         </ResponsiveContainer>
            <div className="absolute top-2 right-[10px] text-xs text-slate-400">万kWh</div>
       </div>
     </div>
   );
 }