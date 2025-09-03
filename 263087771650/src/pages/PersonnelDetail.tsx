import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { ArrowLeft } from 'lucide-react';

interface Personnel {
  id: string;
  name: string;
  department: string;
  status: 'active' | 'inactive';
  position: string;
  shift: string;
}

// 模拟人员数据
const personnelData: Personnel[] = [
  { id: '004', name: 'XXX', department: '生产部', status: 'active', position: '工艺员', shift: '早班' },
  { id: '005', name: 'XXX', department: '生产部', status: 'active', position: '车间主任', shift: '早班' },
  { id: '006', name: 'XXX', department: '生产部', status: 'inactive', position: '班组长', shift: '中班' },
  { id: '007', name: 'XXX', department: '生产部', status: 'active', position: '操作工', shift: '早班' },
  { id: '008', name: 'XXX', department: '质量部', status: 'active', position: '质检员', shift: '早班' },
  { id: '009', name: 'XXX', department: '设备部', status: 'active', position: '维修工', shift: '中班' },
];

// 部门人员分布
const departmentData = [
  { name: '生产部', value: 28 },
  { name: '质量部', value: 8 },
  { name: '设备部', value: 6 },
  { name: '技术部', value: 5 },
  { name: '管理部', value: 4 },
];

// 班次人员分布
const shiftData = [
  { name: '早班', active: 22, total: 25 },
  { name: '中班', active: 18, total: 20 },
  { name: '晚班', active: 15, total: 18 },
  { name: '夜班', active: 8, total: 10 },
];

// 颜色配置
const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#6366f1', '#ec4899'];

export default function PersonnelDetail() {
  const navigate = useNavigate();
  
  useEffect(() => {
    document.title = "人员统计详情 - 银杏酮酯原料药数字孪生平台";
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
        <h1 className="text-xl font-bold text-blue-300">人员统计详情</h1>
        <div></div>
      </div>
      
      {/* 主要内容 */}
      <main className="p-6 max-w-6xl mx-auto">
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold text-blue-300 mb-4 flex items-center gap-2">
                <i className="fa fa-pie-chart text-blue-400"></i> 部门人员分布
              </h3>
              <div className="h-64 bg-slate-800/30 rounded-lg p-4 border border-slate-700/50 flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={departmentData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      animationDuration={1500}
                    >
                      {departmentData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip 
                      formatter={(value) => [`${value} 人`, '人数']}
                      contentStyle={{ backgroundColor: '#0f172a', borderColor: '#3b82f6', color: 'white' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-blue-300 mb-4 flex items-center gap-2">
                <i className="fa fa-bar-chart text-blue-400"></i> 班次人员分布
              </h3>
              <div className="h-64 bg-slate-800/30 rounded-lg p-4 border border-slate-700/50">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={shiftData}
                    margin={{ top: 20, right: 10, left: 0, bottom: 5 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                    <XAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                    <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#0f172a', borderColor: '#3b82f6', color: 'white' }}
                      formatter={(value) => [`${value} 人`, '']}
                    />
                    <Legend />
                    <Bar dataKey="total" name="应到人数" fill="#3b82f6" radius={[4, 4, 0, 0]} animationDuration={1500} />
                    <Bar dataKey="active" name="实到人数" fill="#10b981" radius={[4, 4, 0, 0]} animationDuration={1500} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-blue-300 mb-4 flex items-center gap-2">
              <i className="fa fa-list text-blue-400"></i> 人员详细列表
            </h3>
            <div className="overflow-x-auto bg-slate-800/30 rounded-lg border border-slate-700/50">
              <table className="min-w-full divide-y divide-slate-700">
                <thead>
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">姓名</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">工号</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">部门</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">职位</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">班次</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">状态</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-700/50">
                  {personnelData.map((person) => (
                    <tr key={person.id} className="hover:bg-slate-700/20 transition-colors">
                      <td className="px-4 py-3 whitespace-nowrap text-sm text-white">{person.name}</td>
                      <td className="px-4 py-3 whitespace-nowrap text-sm text-slate-300">{person.id}</td>
                      <td className="px-4 py-3 whitespace-nowrap text-sm text-slate-300">{person.department}</td>
                      <td className="px-4 py-3 whitespace-nowrap text-sm text-slate-300">{person.position}</td>
                      <td className="px-4 py-3 whitespace-nowrap text-sm text-slate-300">{person.shift}</td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          person.status === 'active' 
                            ? 'bg-green-500/20 text-green-400' 
                            : 'bg-red-500/20 text-red-400'
                        }`}>
                          {person.status === 'active' ? '在岗' : '不在岗'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}