import { Bell, HelpCircle, BrainCircuit, Calendar, X, Send } from 'lucide-react';
import { useState, useRef } from 'react';
import AIChatModal from './AIChatModal';
import HelpModal from './HelpModal';

interface NavigationHeaderProps {
  title: string;
  currentTime: string;
}

export default function NavigationHeader({ title, currentTime }: NavigationHeaderProps) {
  const [isAIChatOpen, setIsAIChatOpen] = useState(false);
  const [isHelpOpen, setIsHelpOpen] = useState(false);

  return (
    <header className="bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 text-white py-3 px-6 flex items-center justify-between border-b border-blue-500/50 shadow-lg shadow-blue-900/20 relative overflow-hidden">
      {/* 背景装饰效果 */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-blue-500 rounded-full filter blur-[100px]"></div>
        <div className="absolute bottom-0 right-1/3 w-80 h-80 bg-indigo-500 rounded-full filter blur-[120px]"></div>
      </div>
      
      {/* 左侧导航按钮 */}
      <div className="flex items-center space-x-2 relative z-10">
        <button className="bg-blue-700/90 hover:bg-blue-600 text-white px-4 py-2 rounded-md flex items-center gap-2 font-semibold transition-all duration-300 shadow-md shadow-blue-900/30 border border-blue-500/30">
          <i className="fa fa-bar-chart"></i> 数据总览
        </button>
        <button className="bg-transparent hover:bg-blue-800/50 text-blue-200 px-4 py-2 rounded-md flex items-center gap-2 font-semibold transition-all duration-300 hover:border border-blue-500/50 rounded-md">
          <i className="fa fa-cogs"></i> 生产管理
        </button>
        <button className="bg-transparent hover:bg-blue-800/50 text-blue-200 px-4 py-2 rounded-md flex items-center gap-2 font-semibold transition-all duration-300 hover:border border-blue-500/50 rounded-md">
          <i className="fa fa-industry"></i> 设备管理
        </button>
      </div>
      
      {/* 中央标题 */}
      <h1 className="text-[clamp(1.2rem,3vw,1.8rem)] font-bold text-white tracking-wide relative z-10 drop-shadow-lg">
        <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-300 to-cyan-300">{title}</span>
      </h1>
      
      {/* 右侧功能区 */}
      <div className="flex items-center space-x-4 relative z-10">
        <button 
          className="flex items-center gap-2 text-white hover:text-blue-300 transition-all duration-300 hover:scale-105"
          onClick={() => setIsAIChatOpen(true)}
        >
          <BrainCircuit size={18} className="text-blue-300" />
          <span className="hidden md:inline">智能AI助手</span>
        </button>
        <button 
          className="flex items-center gap-2 text-white hover:text-blue-300 transition-all duration-300 hover:scale-105"
          onClick={() => setIsHelpOpen(true)}
        >
          <HelpCircle size={18} className="text-blue-300" />
          <span className="hidden md:inline">帮助说明</span>
        </button>
        <div className="flex items-center gap-2 text-blue-100 bg-slate-800/50 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-blue-900/50">
          <Calendar size={16} className="text-blue-400" />
          <span>{currentTime}</span>
        </div>
      </div>
      
      {/* AI聊天模态框 */}
      <AIChatModal 
        isOpen={isAIChatOpen} 
        onClose={() => setIsAIChatOpen(false)} 
      />
      
      {/* 帮助模态框 */}
      <HelpModal 
        isOpen={isHelpOpen} 
        onClose={() => setIsHelpOpen(false)} 
      />
    </header>
  );
}