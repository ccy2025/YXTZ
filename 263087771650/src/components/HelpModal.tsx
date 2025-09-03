import { useState } from 'react';
import { X } from 'lucide-react';

export default function HelpModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [activeTab, setActiveTab] = useState('overview');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-blue-700/50 rounded-xl shadow-2xl w-full max-w-3xl max-h-[80vh] flex flex-col">
        {/* 模态框头部 */}
        <div className="bg-gradient-to-r from-blue-900 to-indigo-900 py-3 px-4 rounded-t-xl flex justify-between items-center border-b border-blue-700/50">
          <h3 className="text-white font-semibold flex items-center gap-2">
            <i className="fa fa-question-circle text-blue-300"></i> 帮助说明
          </h3>
          <button 
            onClick={onClose}
            className="text-slate-300 hover:text-white transition-colors"
          >
            <X size={20} />
          </button>
        </div>
        
        {/* 标签页 */}
        <div className="flex border-b border-slate-700">
          <button
            className={`px-4 py-2 text-sm font-medium transition-colors ${
              activeTab === 'overview' 
                ? 'text-blue-400 border-b-2 border-blue-500' 
                : 'text-slate-400 hover:text-white'
            }`}
            onClick={() => setActiveTab('overview')}
          >
            功能概述
          </button>
          <button
            className={`px-4 py-2 text-sm font-medium transition-colors ${
              activeTab === 'operation' 
                ? 'text-blue-400 border-b-2 border-blue-500' 
                : 'text-slate-400 hover:text-white'
            }`}
            onClick={() => setActiveTab('operation')}
          >
            操作指南
          </button>
          <button
            className={`px-4 py-2 text-sm font-medium transition-colors ${
              activeTab === 'faq' 
                ? 'text-blue-400 border-b-2 border-blue-500' 
                : 'text-slate-400 hover:text-white'
            }`}
            onClick={() => setActiveTab('faq')}
          >
            常见问题
          </button>
        </div>
        
        {/* 内容区域 */}
        <div className="flex-1 overflow-y-auto p-6 text-slate-300">
          {activeTab === 'overview' && (
            <div className="space-y-4">
              <h4 className="text-white text-lg font-medium">系统功能概述</h4>
              <p>本系统是银杏酮酯原料药数字孪生平台，主要提供以下核心功能：</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>生产数据监控与分析</li>
                <li>能耗监测与优化建议</li>
                <li>设备状态实时监控</li>
                <li>安全告警与预警</li>
                <li>人员管理与调度</li>
                <li>视频监控与历史回放</li>
              </ul>
              <p className="mt-4">通过左侧和右侧的悬浮面板，您可以快速访问各核心功能模块。点击各面板中的"查看详情"按钮，可以进入相应的详细数据页面。</p>
            </div>
          )}
          
          {activeTab === 'operation' && (
            <div className="space-y-4">
              <h4 className="text-white text-lg font-medium">基本操作指南</h4>
              
              <div>
                <h5 className="text-blue-300 font-medium mb-2">1. 数据面板操作</h5>
                <ul className="list-disc pl-6 space-y-1">
                  <li>点击面板标题栏可展开/折叠面板</li>
                  <li>鼠标悬停在图表上可查看详细数据</li>
                  <li>点击"查看详情"进入详细数据分析页面</li>
                </ul>
              </div>
              
              <div>
                <h5 className="text-blue-300 font-medium mb-2">2. 视频监控操作</h5>
                <ul className="list-disc pl-6 space-y-1">
                  <li>点击摄像头列表切换监控画面</li>
                  <li>支持播放/暂停、音量调节、全屏等操作</li>
                  <li>点击"查看详情"进入多摄像头监控页面</li>
                </ul>
              </div>
              
              <div>
                <h5 className="text-blue-300 font-medium mb-2">3. 智能AI助手使用</h5>
                <ul className="list-disc pl-6 space-y-1">
                  <li>点击顶部导航栏的"智能AI助手"打开对话窗口</li>
                  <li>输入您的问题，AI助手将提供相关帮助</li>
                  <li>支持生产数据查询、操作指导、故障排查等功能</li>
                </ul>
              </div>
            </div>
          )}
          
          {activeTab === 'faq' && (
            <div className="space-y-4">
              <h4 className="text-white text-lg font-medium">常见问题解答</h4>
              
              <div className="border border-slate-700 rounded-lg overflow-hidden">
                <div className="bg-slate-800 px-4 py-3 font-medium text-white">
                  Q: 如何查看历史生产数据？
                </div>
                <div className="p-4">
                  A: 您可以点击"生产运营"面板中的"查看详情"按钮，进入生产详情页面后即可查看历史生产数据趋势图表和详细数据表格。
                </div>
              </div>
              
              <div className="border border-slate-700 rounded-lg overflow-hidden">
                <div className="bg-slate-800 px-4 py-3 font-medium text-white">
                  Q: 视频监控加载失败怎么办？
                </div>
                <div className="p-4">
                  A: 视频加载失败可能是由于网络问题或摄像头离线。您可以尝试刷新页面，或检查摄像头状态指示灯。如果问题持续，请联系系统管理员。
                </div>
              </div>
              
              <div className="border border-slate-700 rounded-lg overflow-hidden">
                <div className="bg-slate-800 px-4 py-3 font-medium text-white">
                  Q: 如何导出数据报表？
                </div>
                <div className="p-4">
                  A: 在各详情页面中，您可以找到"导出报表"按钮，支持导出Excel、PDF等格式的报表文件。系统默认保留最近3个月的历史数据。
                </div>
              </div>
              
              <div className="border border-slate-700 rounded-lg overflow-hidden">
                <div className="bg-slate-800 px-4 py-3 font-medium text-white">
                  Q: 系统支持多用户同时登录吗？
                </div>
                <div className="p-4">
                  A: 是的，系统支持多用户同时登录。不同用户根据权限不同，可以访问不同的功能模块和数据。管理员可以在"系统设置-用户管理"中配置用户权限。
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}