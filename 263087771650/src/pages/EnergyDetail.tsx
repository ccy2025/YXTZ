import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell, Legend, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { ArrowLeft } from 'lucide-react';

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

export default function EnergyDetail() {
  const navigate = useNavigate();
  
  useEffect(() => {
    document.title = "能耗分析详情 - 银杏酮酯原料药数字孪生平台";
  }, []);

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
        <h1 className="text-xl font-bold text-blue-300">能耗分析详情</h1>
        <div></div>
      </div>
      
      {/* 主要内容 */}
      <main className="p-6 max-w-6xl mx-auto">
        <div className="space-y-8">
          <div>
            <h3 className="text-lg font-semibold text-blue-300 mb-4 flex items-center gap-2">
              <i className="fa fa-area-chart text-blue-400"></i> 能耗趋势分析
            </h3>
            <div className="h-80 bg-slate-800/30 rounded-lg p-4 border border-slate-700/50">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={energyData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                  <XAxis dataKey="month" tick={{ fill: '#94a3b8' }} axisLine={{ stroke: '#334155' }} />
                  <YAxis tick={{ fill: '#94a3b8' }} axisLine={{ stroke: '#334155' }} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#3b82f6', color: 'white' }}
                    formatter={(value, name) => {
                      const unit = name === 'water' ? '万吨' : '万kWh';
                      const label = name === 'electricity' ? '电力' : name === 'water' ? '水' : '蒸汽';
                      return [`${value} ${unit}`, label];
                    }}
                  />
                  <Legend />
                  <Line 
                    type="monotone" 
                    dataKey="electricity" 
                    stroke={ENERGY_COLORS.electricity} 
                    strokeWidth={2}
                    dot={{ r: 4, fill: ENERGY_COLORS.electricity }}
                    name="电力"
                    animationDuration={1500}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="water" 
                    stroke={ENERGY_COLORS.water} 
                    strokeWidth={2}
                    dot={{ r: 4, fill: ENERGY_COLORS.water }}
                    name="水"
                    animationDuration={1500}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="steam" 
                    stroke={ENERGY_COLORS.steam} 
                    strokeWidth={2}
                    dot={{ r: 4, fill: ENERGY_COLORS.steam }}
                    name="蒸汽"
                    animationDuration={1500}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold text-blue-300 mb-4 flex items-center gap-2">
                <i className="fa fa-pie-chart text-blue-400"></i> 能耗分布
              </h3>
              <div className="h-64 bg-slate-800/30 rounded-lg p-4 border border-slate-700/50 flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={energyDistributionData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      animationDuration={1500}
                    >
                      {energyDistributionData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip 
                      formatter={(value) => [`${value}%`, '占比']}
                      contentStyle={{ backgroundColor: '#0f172a', borderColor: '#3b82f6', color: 'white' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-blue-300 mb-4 flex items-center gap-2">
                <i className="fa fa-bar-chart text-blue-400"></i> 月度能耗对比
              </h3>
              <div className="h-64 bg-slate-800/30 rounded-lg p-4 border border-slate-700/50">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={energyData.slice(-6)} // 取最近6个月数据
                    margin={{ top: 20, right: 10, left: 0, bottom: 5 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                    <XAxis dataKey="month" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                    <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#0f172a', borderColor: '#3b82f6', color: 'white' }}
                      formatter={(value) => [`${value} 万kWh`, '能耗']}
                    />
                    <Legend />
                    <Bar dataKey="electricity" name="电力" fill={ENERGY_COLORS.electricity} radius={[4, 4, 0, 0]} animationDuration={1500} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-blue-300 mb-4 flex items-center gap-2">
              <i className="fa fa-radar-chart text-blue-400"></i> 设备能耗分析
            </h3>
            <div className="h-80 bg-slate-800/30 rounded-lg p-4 border border-slate-700/50">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={equipmentEnergyData}>
                  <PolarGrid stroke="#334155" />
                  <PolarAngleAxis dataKey="name" tick={{ fill: '#94a3b8' }} />
                  <PolarRadiusAxis tick={{ fill: '#94a3b8' }} angle={30} domain={[0, 50]} />
                  <Radar name="电力" dataKey="electricity" stroke={ENERGY_COLORS.electricity} fill={ENERGY_COLORS.electricity} fillOpacity={0.6} animationDuration={1500} />
                  <Radar name="水" dataKey="water" stroke={ENERGY_COLORS.water} fill={ENERGY_COLORS.water} fillOpacity={0.6} animationDuration={1500} />
                  <Radar name="蒸汽" dataKey="steam" stroke={ENERGY_COLORS.steam} fill={ENERGY_COLORS.steam} fillOpacity={0.6} animationDuration={1500} />
                  <Legend />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}