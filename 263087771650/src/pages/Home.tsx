import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import NavigationHeader from '@/components/NavigationHeader';
import ProductionStats from '@/components/ProductionStats';
import EnergyAnalysis from '@/components/EnergyAnalysis';
import PersonnelList from '@/components/PersonnelList';
import VideoMonitoring from '@/components/VideoMonitoring';
import SafetyAlerts from '@/components/SafetyAlerts';
import EquipmentMonitoring from '@/components/EquipmentMonitoring';

// 格式化当前时间
const formatDateTime = () => {
  const now = new Date();
  const date = now.toLocaleDateString('zh-CN', { 
    year: 'numeric', 
    month: '2-digit', 
    day: '2-digit' 
  });
  const time = now.toLocaleTimeString('zh-CN', { 
    hour: '2-digit', 
    minute: '2-digit', 
    second: '2-digit' 
  });
  return `${date} ${time}`;
};

export default function Home() {
  const [currentTime, setCurrentTime] = useState(formatDateTime());
  
  // 实时更新时间
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(formatDateTime());
    }, 1000);
    
    return () => clearInterval(timer);
  }, []);
  
  return (
    <div className="min-h-screen bg-slate-900 text-white overflow-hidden">
      {/* 导航头部 */}
      <NavigationHeader 
        title="银杏酮酯原料药数字孪生平台" 
        currentTime={currentTime} 
      />
       {/* 主内容区域 - 全屏模型展示 */}
       <main className="relative w-full h-[calc(100vh-60px)] overflow-hidden">
         {/* 背景图片 */}
         <div className="absolute inset-0 z-0">
           <img 
             src="https://lf-code-agent.coze.cn/obj/x-ai-cn/263087771650/attachment/企业微信截图_17567196493352_20250902112028.png" 
             alt="工厂3D模型" 
             className="w-full h-full object-cover"
           />
           {/* 蓝色渐变叠加层 */}
           <div className="absolute inset-0 bg-gradient-to-t from-blue-900/60 via-blue-900/30 to-transparent"></div>
         </div>
         
         {/* 左侧悬浮面板 */}
           <div className="absolute top-4 left-4 w-80 z-10 flex flex-col gap-3">
            <div className="bg-slate-900/60 backdrop-blur-md border border-blue-700/50 rounded-xl shadow-xl shadow-blue-900/40 overflow-hidden transform transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-blue-900/50 hover:border-blue-500/70 group">
              <ProductionStats annualPlan="440 万吨" yesterdayTotal="2 万吨" />
            </div>
            <div className="bg-slate-900/60 backdrop-blur-md border border-blue-700/50 rounded-xl shadow-xl shadow-blue-900/40 overflow-hidden transform transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-blue-900/50 hover:border-blue-500/70 group">
              <EnergyAnalysis />
            </div>
            <div className="bg-slate-900/60 backdrop-blur-md border border-blue-700/50 rounded-xl shadow-xl shadow-blue-900/40 overflow-hidden transform transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-blue-900/50 hover:border-blue-500/70 group">
              <PersonnelList />
            </div>
         </div>
         
         {/* 右侧悬浮面板 */}
           <div className="absolute top-4 right-4 w-80 z-10 flex flex-col gap-3">
            <div className="bg-slate-900/60 backdrop-blur-md border border-blue-700/50 rounded-xl shadow-xl shadow-blue-900/40 overflow-hidden transform transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-blue-900/50 hover:border-blue-500/70 group">
              <VideoMonitoring />
            </div>
            <div className="bg-slate-900/60 backdrop-blur-md border border-blue-700/50 rounded-xl shadow-xl shadow-blue-900/40 overflow-hidden transform transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-blue-900/50 hover:border-blue-500/70 group">
              <SafetyAlerts />
            </div>
            <div className="bg-slate-900/60 backdrop-blur-md border border-blue-700/50 rounded-xl shadow-xl shadow-blue-900/40 overflow-hidden transform transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-blue-900/50 hover:border-blue-500/70 group">
              <EquipmentMonitoring monitoringPoints={30} monitoringTypes={35} />
            </div>
         </div>
         
         {/* 交互控制按钮 */}
         <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-10 flex gap-3">
           <button className="bg-blue-700 hover:bg-blue-600 text-white px-4 py-2 rounded-full flex items-center gap-2 transition-all shadow-lg shadow-blue-900/30">
             <i className="fa fa-refresh"></i>
             <span>刷新模型</span>
           </button>
            <button 
              className="bg-slate-800/80 hover:bg-slate-700 text-white px-4 py-2 rounded-full flex items-center gap-2 transition-all shadow-lg"
              onClick={async () => {
                try {
                  // 尝试请求全屏
                  if (document.documentElement.requestFullscreen) {
                    await document.documentElement.requestFullscreen();
                  } else if ((document.documentElement as any).webkitRequestFullscreen) {
                    await (document.documentElement as any).webkitRequestFullscreen();
                  } else if ((document.documentElement as any).msRequestFullscreen) {
                    await (document.documentElement as any).msRequestFullscreen();
                  }
                } catch (err) {
                  // 捕获全屏请求被拒绝的错误
                  console.error('全屏请求被拒绝:', err);
                  toast.error('无法进入全屏模式，请求已被拒绝');
                }
              }}
            >
              <i className="fa fa-expand"></i>
              <span>全屏查看</span>
            </button>
         </div>
       </main>
    </div>
  );
}