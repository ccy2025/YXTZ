import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell, RadialBarChart, RadialBar, Legend } from 'recharts';
import { ArrowLeft, FlaskConical, Thermometer, Scale } from 'lucide-react';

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

export default function EquipmentDetail() {
  const navigate = useNavigate();
  
  useEffect(() => {
    document.title = "设备监测详情 - 银杏酮酯原料药数字孪生平台";
  }, []);

  // 计算参数百分比（用于环形图）
  const getParameterPercentage = (param: keyof typeof processParameters) => {
    const { min, max, current } = processParameters[param];
    const percentage = ((current - min) / (max - min)) * 100;
    return Math.min(Math.max(percentage, 0), 100); // 确保值在0-100范围内
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {/* 页面头部 */}
      <div className="bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 py-4 px-6 flex items-center justify-between border-b border-blue-500/50 shadow-lg">
        <button 
          onClick={() => navigate('/')}
          className="text-white flex items-center gap-2 hover:text-blue-300 transition-colors"
        >
          <ArrowLeft size={20} />
          <span>返回首页</span>
        </button>
        <h1 className="text-xl font-bold text-blue-300">银杏酮酯原料药生产监测详情</h1>
        <div></div>
      </div>
      
      {/* 主要内容 */}
      <main className="p-6 max-w-6xl mx-auto">
        <div className="space-y-8">
          <div>
            <h3 className="text-lg font-semibold text-blue-300 mb-4 flex items-center gap-2">
              <i className="fa fa-tachometer text-blue-400"></i> 实时工艺参数
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {Object.entries(processParameters).map(([key, { min, max, unit, current }]) => (
                <div key={key} className="bg-slate-800/30 rounded-lg p-4 border border-slate-700/50">
                  <h4 className="text-slate-400 text-sm mb-2 capitalize">{key === 'ph' ? 'pH值' : key === 'temperature' ? '反应温度' : key === 'pressure' ? '反应压力' : '粘度'}</h4>
                  <div className="h-32">
                   <ResponsiveContainer width="100%" height="100%">
                     <RadialBarChart 
                       innerRadius="60%" 
                       outerRadius="100%" 
                       data={[{ value: getParameterPercentage(key as keyof typeof processParameters) }]} 
                       startAngle={90} 
                       endAngle={-270}
                       cx="50%"
                       cy="50%"
                       width="100%"
                       height="100%"
                     >
                       <RadialBar 
                         background 
                         clockWise 
                         dataKey="value" 
                         fill="#3b82f6" 
                         radius={[4, 4, 0, 0]}
                         animationDuration={1500}
                       />
                     </RadialBarChart>
                   </ResponsiveContainer>
                  </div>
                  <div className="flex justify-between items-center mt-2">
                    <span className="text-xs text-slate-400">{min} {unit}</span>
                    <span className="text-lg font-bold text-white">{current} {unit}</span>
                    <span className="text-xs text-slate-400">{max} {unit}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-blue-300 mb-4 flex items-center gap-2">
              <i className="fa fa-area-chart text-blue-400"></i> 工艺参数趋势
            </h3>
            <div className="h-80 bg-slate-800/30 rounded-lg p-4 border border-slate-700/50">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={productionData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                  <XAxis dataKey="time" tick={{ fill: '#94a3b8' }} axisLine={{ stroke: '#334155' }} />
                  <YAxis 
                    yAxisId="left"
                    tick={{ fill: '#94a3b8' }} 
                    axisLine={{ stroke: '#334155' }}
                    domain={[65, 75]}
                    orientation="left"
                    label={{ value: '温度 (°C)', angle: -90, position: 'insideLeft', fill: '#94a3b8' }}
                  />
                  <YAxis 
                    yAxisId="right"
                    tick={{ fill: '#94a3b8' }} 
                    axisLine={{ stroke: '#334155' }}
                    domain={[1.0, 1.5]}
                    orientation="right"
                    label={{ value: '压力 (MPa)', angle: 90, position: 'insideRight', fill: '#94a3b8' }}
                  />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#3b82f6', color: 'white' }}
                    formatter={(value, name) => {
                      if (name === 'temperature') return [`${value} °C`, '反应温度'];
                      if (name === 'pressure') return [`${value} MPa`, '反应压力'];
                      if (name === 'ph') return [`${value}`, 'pH值'];
                      return [`${value} cP`, '粘度'];
                    }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="temperature" 
                    stroke="#3b82f6" 
                    strokeWidth={2}
                    yAxisId="left"
                    dot={{ r: 4, fill: '#3b82f6' }}
                    name="反应温度"
                    animationDuration={1500}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="pressure" 
                    stroke="#10b981" 
                    strokeWidth={2}
                    yAxisId="right"
                    dot={{ r: 4, fill: '#10b981' }}
                    name="反应压力"
                    animationDuration={1500}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="ph" 
                    stroke="#f59e0b" 
                    strokeWidth={2}
                    yAxisId="left"
                    dot={{ r: 4, fill: '#f59e0b' }}
                    name="pH值"
                    animationDuration={1500}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="viscosity" 
                    stroke="#8b5cf6" 
                    strokeWidth={2}
                    yAxisId="right"
                    dot={{ r: 4, fill: '#8b5cf6' }}
                    name="粘度"
                    animationDuration={1500}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold text-blue-300 mb-4 flex items-center gap-2">
                <i className="fa fa-pie-chart text-blue-400"></i> 设备状态分布
              </h3>
              <div className="h-64 bg-slate-800/30 rounded-lg p-4 border border-slate-700/50 flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={equipmentStatusData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      animationDuration={1500}
                    >
                      {equipmentStatusData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      formatter={(value) => [`${value} 台`, '设备数量']}
                      contentStyle={{ backgroundColor: '#0f172a', borderColor: '#3b82f6', color: 'white' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-blue-300 mb-4 flex items-center gap-2">
                <i className="fa fa-bar-chart text-blue-400"></i> 批次质量对比
              </h3>
              <div className="h-64 bg-slate-800/30 rounded-lg p-4 border border-slate-700/50">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={batchQualityData}
                    margin={{ top: 20, right: 10, left: 0, bottom: 5 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                    <XAxis dataKey="batch" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                    <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} domain={[90, 100]} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#0f172a', borderColor: '#3b82f6', color: 'white' }}
                      formatter={(value) => [`${value}%`, '']}
                    />
                    <Bar dataKey="purity" name="纯度" fill="#3b82f6" radius={[4, 4, 0, 0]} animationDuration={1500} />
                    <Bar dataKey="yield" name="收率" fill="#10b981" radius={[4, 4, 0, 0]} animationDuration={1500} />
                    <Bar dataKey="stability" name="稳定性" fill="#f59e0b" radius={[4, 4, 0, 0]} animationDuration={1500} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}