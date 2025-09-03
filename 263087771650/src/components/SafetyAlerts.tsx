import { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell, Legend } from 'recharts';
import { AlertTriangle, Info, ShieldAlert, Activity, Zap, ThermometerSun, Droplets, Wind } from 'lucide-react';
import DetailModal from './DetailModal';
import { useNavigate } from 'react-router-dom';

interface AlertItem {
  id: string;
  title: string;
  count: number;
  color: string;
  icon: React.ReactNode;
  bgColor: string;
}

interface AlertRecord {
  id: string;
  time: string;
  type: string;
  location: string;
  severity: 'high' | 'medium' | 'low';
  status: 'unhandled' | 'handling' | 'handled';
}

// 告警类型数据
const alertData: AlertItem[] = [
  { 
    id: 'temperature', 
    title: '温度告警', 
    count: 12, 
    color: 'text-red-500',
    bgColor: 'bg-red-500/10',
    icon: <ThermometerSun size={18} />
  },
  { 
    id: 'pressure', 
    title: '压力告警', 
    count: 8, 
    color: 'text-amber-500',
    bgColor: 'bg-amber-500/10',
    icon: <Zap size={18} />
  },
  { 
    id: 'leak', 
    title: '泄漏告警', 
    count: 3, 
    color: 'text-blue-500',
    bgColor: 'bg-blue-500/10',
    icon: <Droplets size={18} />
  },
  { 
    id: 'gas', 
    title: '气体告警', 
    count: 5, 
    color: 'text-purple-500',
    bgColor: 'bg-purple-500/10',
    icon: <Wind size={18} />
  },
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

export default function SafetyAlerts() {
  const navigate = useNavigate();
  
  // 获取告警状态样式
  const getSeverityStyle = (severity: string) => {
    switch(severity) {
      case 'high': return 'bg-red-500/20 text-red-400';
      case 'medium': return 'bg-amber-500/20 text-amber-400';
      case 'low': return 'bg-blue-500/20 text-blue-400';
      default: return 'bg-slate-500/20 text-slate-400';
    }
  };

  return (
     <div className="p-4 h-[320px]">
       <div className="flex justify-between items-center mb-4">
          <h2 className="text-white font-semibold flex items-center gap-2">
           <i className="fa fa-exclamation-triangle text-amber-400"></i> 安全告警
         </h2>
         <button 
            className="text-white hover:text-blue-300 text-xs bg-blue-900/30 hover:bg-blue-800/40 px-2 py-1 rounded transition-colors flex items-center gap-1"
           onClick={() => navigate('/safety-detail')}
         >
           查看详情 <i className="fa fa-angle-right"></i>
         </button>
       </div>
       
       <div className="grid grid-cols-2 gap-4">
          {alertData.map(alert => (
           <div key={alert.id} className="flex flex-col items-center group">
             <div className={`w-20 h-20 rounded-full ${alert.bgColor} border border-current/30 flex flex-col items-center justify-center mb-2 transition-all duration-300 group-hover:scale-105 group-hover:shadow-lg group-hover:shadow-current/20`}>
               <div className={`w-6 h-6 rounded-full ${alert.color} flex items-center justify-center mb-1`}>
                 {alert.icon}
               </div>
               <span className="text-white text-xl font-bold">{alert.count}</span>
             </div>
             <span className="text-slate-300 text-sm text-center group-hover:text-white transition-colors">{alert.title}</span>
           </div>
         ))}
       </div>
     </div>
   );
 }