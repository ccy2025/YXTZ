import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Line, PieChart, Pie, Cell, Legend } from 'recharts';
import { ArrowLeft } from 'lucide-react';

// 模拟生产数据
const productionData = [
  { month: '4月', value: 33.76, target: 35 },
  { month: '5月', value: 36.85, target: 35 },
  { month: '6月', value: 35.63, target: 36 },
  { month: '7月', value: 40.81, target: 38 },
  { month: '8月', value: 38.17, target: 40 },
];

// 产品类别占比数据
const productCategoryData = [
  { name: '原料药A', value: 45 },
  { name: '原料药B', value: 30 },
  { name: '原料药C', value: 15 },
  { name: '其他', value: 10 },
];

// 颜色配置
const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#6366f1'];

export default function ProductionDetail() {
  const navigate = useNavigate();
  
  useEffect(() => {
    document.title = "生产运营详情 - 银杏酮酯原料药数字孪生平台";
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
        <h1 className="text-xl font-bold text-blue-300">生产运营详情</h1>
        <div></div>
      </div>
      
      {/* 主要内容 */}
      <main className="p-6 max-w-6xl mx-auto">
        <div className="space-y-8">
          <div>
            <h3 className="text-lg font-semibold text-blue-300 mb-4 flex items-center gap-2">
              <i className="fa fa-bar-chart text-blue-400"></i> 生产趋势分析
            </h3>
             <div className="h-80 bg-slate-800/30 rounded-lg p-4 border border-slate-700/50">
               <ResponsiveContainer width="100%" height="100%">
                 <BarChart data={productionData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                   <defs>
                     <linearGradient id="colorProductionDetail" x1="0" y1="0" x2="0" y2="1">
                       <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.8}/>
                       <stop offset="100%" stopColor="#3b82f6" stopOpacity={0.4}/>
                     </linearGradient>
                   </defs>
                   <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                   <XAxis dataKey="month" tick={{ fill: '#94a3b8' }} axisLine={{ stroke: '#334155' }} />
                   <YAxis tick={{ fill: '#94a3b8' }} axisLine={{ stroke: '#334155' }} />
                   <Tooltip 
                     contentStyle={{ backgroundColor: '#0f172a', borderColor: '#3b82f6', color: 'white' }}
                     formatter={(value) => [`${value} 万吨`, '产量']}
                   />
                   <Legend />
                   <Bar 
                     dataKey="value" 
                     radius={[4, 4, 0, 0]} 
                     fill="url(#colorProductionDetail)"
                     name="实际产量"
                     animationDuration={1500}
                   />
                   <Line
                     type="monotone"
                     dataKey="target"
                     stroke="#f59e0b"
                     strokeWidth={2}
                     dot={{ r: 6, fill: "#f59e0b" }}
                     name="目标产量"
                     animationDuration={1500}
                   />
                 </BarChart>
               </ResponsiveContainer>
             </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-blue-300 mb-4 flex items-center gap-2">
              <i className="fa fa-pie-chart text-blue-400"></i> 产品类别占比
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="h-64 bg-slate-800/30 rounded-lg p-4 border border-slate-700/50 flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={productCategoryData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      animationDuration={1500}
                    >
                      {productCategoryData.map((entry, index) => (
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
              <div className="bg-slate-800/30 rounded-lg p-4 border border-slate-700/50 flex flex-col justify-center">
                <h4 className="text-slate-300 mb-3 text-sm font-medium">生产指标</h4>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-slate-400">计划完成率</span>
                      <span className="text-green-400 font-medium">92.5%</span>
                    </div>
                    <div className="w-full bg-slate-700/50 rounded-full h-2">
                      <div className="bg-green-500 h-2 rounded-full" style={{ width: '92.5%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-slate-400">产品合格率</span>
                      <span className="text-green-400 font-medium">99.2%</span>
                    </div>
                    <div className="w-full bg-slate-700/50 rounded-full h-2">
                      <div className="bg-green-500 h-2 rounded-full" style={{ width: '99.2%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-slate-400">设备利用率</span>
                      <span className="text-blue-400 font-medium">87.8%</span>
                    </div>
                    <div className="w-full bg-slate-700/50 rounded-full h-2">
                      <div className="bg-blue-500 h-2 rounded-full" style={{ width: '87.8%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-slate-400">能耗降低率</span>
                      <span className="text-purple-400 font-medium">5.3%</span>
                    </div>
                    <div className="w-full bg-slate-700/50 rounded-full h-2">
                      <div className="bg-purple-500 h-2 rounded-full" style={{ width: '5.3%' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}