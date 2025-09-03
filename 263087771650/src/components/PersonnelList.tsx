import { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import DetailModal from './DetailModal';
import { useNavigate } from 'react-router-dom';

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

export default function PersonnelList() {
  const navigate = useNavigate();
  
  // 计算统计数据
  const totalPersonnel = personnelData.length;
  const activePersonnel = personnelData.filter(p => p.status === 'active').length;
  const activeRate = ((activePersonnel / totalPersonnel) * 100).toFixed(1);

  return (
     <div className="bg-slate-900/70 border border-blue-800 rounded-lg p-4 shadow-lg shadow-blue-900/20 h-[320px]">
       <div className="flex justify-between items-center mb-4">
           <h2 className="text-white font-semibold flex items-center gap-2">
           <i className="fa fa-users"></i> 人员统计
         </h2>
         <button 
             className="text-white hover:text-blue-300 text-xs bg-blue-900/30 hover:bg-blue-800/40 px-2 py-1 rounded transition-colors flex items-center gap-1"
           onClick={() => navigate('/personnel-detail')}
         >
           查看详情 <i className="fa fa-angle-right"></i>
         </button>
       </div>
       
       <div className="grid grid-cols-2 gap-3 mb-4">
         <div className="bg-slate-800/40 backdrop-blur-sm rounded-lg p-3 text-center border border-slate-700/50 hover:border-blue-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-blue-900/20 transform hover:-translate-y-0.5">
           <div className="text-slate-400 text-xs mb-1">总人数</div>
           <div className="text-white text-xl font-bold">{totalPersonnel}</div>
         </div>
         <div className="bg-slate-800/40 backdrop-blur-sm rounded-lg p-3 text-center border border-slate-700/50 hover:border-blue-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-blue-900/20 transform hover:-translate-y-0.5">
           <div className="text-slate-400 text-xs mb-1">在岗率</div>
           <div className="text-green-400 text-xl font-bold">{activeRate}%</div>
         </div>
       </div>
       
       <div className="overflow-hidden rounded-lg border border-slate-700">
          <div className="grid grid-cols-4 bg-slate-800 text-slate-300 text-xs py-2 px-3 font-medium">
            <div>姓名</div>
            
            <div>工号</div>
            <div>部门</div>
            <div>状态</div>
          </div>
          
          {personnelData.slice(0, 4).map((person, index) => (
            <div 
               key={person.id} 
               className={`grid grid-cols-4 py-2 px-3 text-xs ${index % 2 === 0 ? 'bg-slate-800/30' : 'bg-slate-800/50'}`}
            >
              <div className="text-white">{person.name}</div>
              <div className="text-slate-300">{person.id}</div>
              <div className="text-slate-300">{person.department}</div>
              <div className="flex items-center justify-center">
                 <span className={`flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs whitespace-nowrap ${
                  person.status === 'active' 
                    ? 'bg-green-500/20 text-green-400' 
                    : 'bg-red-500/20 text-red-400'
                }`}>
                  <span className={`w-2 h-2 rounded-full ${
                    person.status === 'active' ? 'bg-green-500' : 'bg-red-500'
                  }`}></span>
                  {person.status === 'active' ? '在岗' : '不在岗'}
                </span>
              </div>
            </div>
          ))}
        </div>
     </div>
   );
 }