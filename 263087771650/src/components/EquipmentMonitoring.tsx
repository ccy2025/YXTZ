import { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { FlaskConical, Thermometer, Scale } from 'lucide-react';
import DetailModal from './DetailModal';
import { useNavigate } from 'react-router-dom';

// 模拟银杏酮酯原料药生产参数监测数据
const productionData = [
  { time: '00:00', temperature: 68.2, pressure: 1.2, yield: 92.5, ph: 6.8, viscosity: 350 },
  { time: '03:00', temperature: 69.5, pressure: 1.3, yield: 93.1, ph: 6.9, viscosity: 365 },
  { time: '06:00', temperature: 70.1, pressure: 1.25, yield: 92.8, ph: 7.0, viscosity: 370 },
  { time: '09:00', temperature: 69.8, pressure: 1.32, yield: 93.5, ph: 6.9, viscosity: 360 },
  { time: '12:00', temperature: 70.5, pressure: 1.35, yield: 94.2, ph: 7.1, viscosity: 380 },
  { time: '15:00', temperature: 71.2, pressure: 1.33, yield: 93.9, ph: 7.0, viscosity: 375 },
  { time: '18:00', temperature: 70.8, pressure: 1.30, yield: 93.7, ph: 6.9, viscosity: 370 },
  { time: '21:00', temperature: 69.9, pressure: 1.28, yield: 93.2, ph: 6.8, viscosity: 365 },
];

// 设备状态数据
const equipmentStatusData = [
  { name: '正常', value: 25, color: '#10b981' },
  { name: '预警', value: 3, color: '#f59e0b' },
  { name: '故障', value: 1, color: '#ef4444' },
];

// 批次质量数据
const batchQualityData = [
  { batch: 'B230801', purity: 99.2, yield: 93.5, stability: 98.7 },
  { batch: 'B230802', purity: 99.5, yield: 94.2, stability: 99.1 },
  { batch: 'B230803', purity: 99.1, yield: 93.8, stability: 98.5 },
  { batch: 'B230804', purity: 99.3, yield: 94.0, stability: 98.9 },
  { batch: 'B230805', purity: 99.6, yield: 94.5, stability: 99.2 },
];

// 工艺参数范围
const processParameters = {
  temperature: { min: 68, max: 72, unit: '°C', current: 70.5 },
  pressure: { min: 1.1, max: 1.4, unit: 'MPa', current: 1.32 },
  ph: { min: 6.5, max: 7.5, unit: '', current: 6.9 },
  viscosity: { min: 340, max: 390, unit: 'cP', current: 370 }
};

interface EquipmentMonitoringProps {
  monitoringPoints: number;
  monitoringTypes: number;
}

export default function EquipmentMonitoring({ monitoringPoints, monitoringTypes }: EquipmentMonitoringProps) {
  const navigate = useNavigate();

  return (
     <div className="bg-slate-900/70 border border-blue-800 rounded-lg p-4 shadow-lg shadow-blue-900/20 h-[320px]">
      <div className="flex justify-between items-center mb-4">
         <h2 className="text-white font-semibold flex items-center gap-2">
          <i className="fa fa-flask"></i> 银杏酮酯原料药生产监测
        </h2>
        <button 
           className="text-white hover:text-blue-300 text-xs bg-blue-900/30 hover:bg-blue-800/40 px-2 py-1 rounded transition-colors flex items-center gap-1"
          onClick={() => navigate('/equipment-detail')}
        >
          查看详情 <i className="fa fa-angle-right"></i>
        </button>
      </div>
      
      <div className="grid grid-cols-3 gap-4 mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-blue-500/20 border border-blue-500 flex items-center justify-center">
            <FlaskConical size={18} className="text-blue-400" />
          </div>
          <div>
            <div className="text-white text-lg font-bold">{monitoringPoints}</div>
            <div className="text-slate-400 text-xs">反应釜</div>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-blue-500/20 border border-blue-500 flex items-center justify-center">
            <Thermometer size={18} className="text-blue-400" />
          </div>
          <div>
            <div className="text-white text-lg font-bold">70.5°C</div>
            <div className="text-slate-400 text-xs">当前温度</div>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-blue-500/20 border border-blue-500 flex items-center justify-center">
            <Scale size={18} className="text-blue-400" />
          </div>
          <div>
            <div className="text-white text-lg font-bold">93.8%</div>
            <div className="text-slate-400 text-xs">产品收率</div>
          </div>
        </div>
      </div>
      
      <div className="mb-2 text-slate-400 text-sm">生产工艺参数趋势</div>
      <div className="h-48">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={productionData} margin={{ top: 5, right: 5, bottom: 5, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
            <XAxis 
              dataKey="time" 
              tick={{ fill: '#94a3b8', fontSize: 10 }} 
              axisLine={false} 
              tickLine={false}
              tickMargin={8}
            />
            <YAxis 
              yAxisId="left"
              tick={{ fill: '#94a3b8', fontSize: 10 }} 
              axisLine={false} 
              tickLine={false}
              tickMargin={8}
              domain={[65, 75]}
              orientation="left"
            />
            <YAxis 
              yAxisId="right"
              tick={{ fill: '#94a3b8', fontSize: 10 }} 
              axisLine={false} 
              tickLine={false}
              tickMargin={8}
              domain={[90, 95]}
              orientation="right"
            />
            <Tooltip 
              contentStyle={{ backgroundColor: '#0f172a', borderColor: '#3b82f6', color: 'white', fontSize: 10 }}
              formatter={(value, name) => {
                if (name === 'temperature') return [`${value} °C`, '反应温度'];
                if (name === 'yield') return [`${value} %`, '产品收率'];
                return [`${value} MPa`, '反应压力'];
              }}
            />
            <Line 
              type="monotone" 
              dataKey="temperature" 
              stroke="#3b82f6" 
              strokeWidth={2}
              yAxisId="left"
              dot={false}
              activeDot={{ r: 4, fill: '#3b82f6' }}
              name="反应温度"
              animationDuration={1500}
            />
            <Line 
              type="monotone" 
              dataKey="pressure" 
              stroke="#10b981" 
              strokeWidth={2}
              yAxisId="left"
              dot={false}
              activeDot={{ r: 4, fill: '#10b981' }}
              name="反应压力"
              animationDuration={1500}
            />
            <Line 
              type="monotone" 
              dataKey="yield" 
              stroke="#f59e0b" 
              strokeWidth={2}
              yAxisId="right"
              dot={false}
              activeDot={{ r: 4, fill: '#f59e0b' }}
              name="产品收率"
              animationDuration={1500}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}