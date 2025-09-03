import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell, Legend } from 'recharts';
import { ArrowLeft } from 'lucide-react';

interface AlertRecord {
  id: string;
  time: string;
  type: string;
  location: string;
  severity: 'high' | 'medium' | 'low';
  status: 'unhandled' | 'handling' | 'handled';
}

// 告警趋势数据
const alertTrendData = [
  { hour: '00:00', alerts: 2 },
  { hour: '03:00', alerts: 1 },
  { hour: '06:00', alerts: 3 },
  { hour: '09:00', alerts: 8 },
  { hour: '12:00', alerts: 5 },
  { hour: '15:00', alerts: 7 },
  { hour: '18:00', alerts: 4 },
  { hour: '21:00', alerts: 2 },
];

// 告警类型分布
const alertTypeData = [
  { name: '温度告警', value: 12, color: '#ef4444' },
  { name: '压力告警', value: 8, color: '#f59e0b' },
  { name: '泄漏告警', value: 3, color: '#3b82f6' },
  { name: '气体告警', value: 5, color: '#8b5cf6' },
  { name: '其他告警', value: 4, color: '#64748b' },
];

// 告警状态分布
const alertStatusData = [
  { name: '未处理', value: 1, color: '#ef4444' },
  { name: '处理中', value: 2, color: '#f59e0b' },
  { name: '已处理', value: 25, color: '#10b981' },
];

// 告警记录
const alertRecords: AlertRecord[] = [
  { id: 'A1001', time: '09:23', type: '温度告警', location: '反应釜R-101', severity: 'high', status: 'unhandled' },
  { id: 'A1002', time: '08:45', type: '压力告警', location: '精馏塔T-202', severity: 'medium', status: 'handling' },
  { id: 'A1003', time: '07:12', type: '泄漏告警', location: '管道P-304', severity: 'high', status: 'handling' },
  { id: 'A1004', time: '06:58', type: '温度告警', location: '反应釜R-102', severity: 'low', status: 'handled' },
  { id: 'A1005', time: '05:33', type: '气体告警', location: '车间B区', severity: 'medium', status: 'handled' },
  { id: 'A1006', time: '04:17', type: '压力告警', location: '反应釜R-103', severity: 'low', status: 'handled' },
];

export default function SafetyDetail() {
  const navigate = useNavigate();
  
  useEffect(() => {
    document.title = "安全告警详情 - 银杏酮酯原料药数字孪生平台";
  }, []);

  // 获取告警状态样式
  const getSeverityStyle = (severity: string) => {
    switch(severity) {
      case 'high': return 'bg-red-500/20 text-red-400';
      case 'medium': return 'bg-amber-500/20 text-amber-400';
      case 'low': return 'bg-blue-500/20 text-blue-400';
      default: return 'bg-slate-500/20 text-slate-400';
    }
  };
  
  const getStatusStyle = (status: string) => {
    switch(status) {
      case 'unhandled': return 'bg-red-500/20 text-red-400';
      case 'handling': return 'bg-amber-500/20 text-amber-400';
      case 'handled': return 'bg-green-500/20 text-green-400';
      default: return 'bg-slate-500/20 text-slate-400';
    }
  };
  
  const getStatusText = (status: string) => {
    switch(status) {
      case 'unhandled': return '未处理';
      case 'handling': return '处理中';
      case 'handled': return '已处理';
      default: return '未知';
    }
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
        <h1 className="text-xl font-bold text-blue-300">安全告警详情</h1>
        <div></div>
      </div>
      
      {/* 主要内容 */}
      <main className="p-6 max-w-6xl mx-auto">
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold text-blue-300 mb-4 flex items-center gap-2">
                <i className="fa fa-pie-chart text-blue-400"></i> 告警类型分布
              </h3>
              <div className="h-64 bg-slate-800/30 rounded-lg p-4 border border-slate-700/50 flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={alertTypeData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      animationDuration={1500}
                    >
                      {alertTypeData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      formatter={(value) => [`${value} 次`, '告警数量']}
                      contentStyle={{ backgroundColor: '#0f172a', borderColor: '#3b82f6', color: 'white' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-blue-300 mb-4 flex items-center gap-2">
                <i className="fa fa-bar-chart text-blue-400"></i> 告警状态分布
              </h3>
              <div className="h-64 bg-slate-800/30 rounded-lg p-4 border border-slate-700/50 flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={alertStatusData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      animationDuration={1500}
                    >
                      {alertStatusData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      formatter={(value) => [`${value} 次`, '告警数量']}
                      contentStyle={{ backgroundColor: '#0f172a', borderColor: '#3b82f6', color: 'white' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-blue-300 mb-4 flex items-center gap-2">
              <i className="fa fa-line-chart text-blue-400"></i> 今日告警趋势
            </h3>
            <div className="h-80 bg-slate-800/30 rounded-lg p-4 border border-slate-700/50">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={alertTrendData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                  <XAxis dataKey="hour" tick={{ fill: '#94a3b8' }} axisLine={{ stroke: '#334155' }} />
                  <YAxis tick={{ fill: '#94a3b8' }} axisLine={{ stroke: '#334155' }} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#3b82f6', color: 'white' }}
                    formatter={(value) => [`${value} 次`, '告警数量']}
                  />
                  <Bar 
                    dataKey="alerts" 
                    radius={[4, 4, 0, 0]} 
                    fill="url(#colorAlerts)"
                    barSize={30}
                    animationDuration={1500}
                  />
                </BarChart>
                <defs>
                  <linearGradient id="colorAlerts" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#ef4444" stopOpacity={0.8}/>
                    <stop offset="100%" stopColor="#ef4444" stopOpacity={0.4}/>
                  </linearGradient>
                </defs>
              </ResponsiveContainer>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-blue-300 mb-4 flex items-center gap-2">
              <i className="fa fa-list-alt text-blue-400"></i> 告警记录
            </h3>
            <div className="overflow-x-auto bg-slate-800/30 rounded-lg border border-slate-700/50">
              <table className="min-w-full divide-y divide-slate-700">
                <thead>
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">告警ID</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">时间</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">类型</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">位置</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">严重程度</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">状态</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-700/50">
                  {alertRecords.map((record) => (
                    <tr key={record.id} className="hover:bg-slate-700/20 transition-colors">
                      <td className="px-4 py-3 whitespace-nowrap text-sm text-white">{record.id}</td>
                      <td className="px-4 py-3 whitespace-nowrap text-sm text-slate-300">{record.time}</td>
                      <td className="px-4 py-3 whitespace-nowrap text-sm text-slate-300">{record.type}</td>
                      <td className="px-4 py-3 whitespace-nowrap text-sm text-slate-300">{record.location}</td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getSeverityStyle(record.severity)}`}>
                          {record.severity === 'high' ? '高' : record.severity === 'medium' ? '中' : '低'}
                        </span>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusStyle(record.status)}`}>
                          {getStatusText(record.status)}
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