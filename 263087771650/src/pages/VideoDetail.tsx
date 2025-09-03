import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Hls from 'hls.js';
import { toast } from 'sonner';
import { ArrowLeft } from 'lucide-react';

// 摄像头列表数据
const cameraList = [
  { id: 'cam1', name: '反应釜区域', location: '生产车间A区', status: 'online' },
  { id: 'cam2', name: '精馏塔区域', location: '生产车间B区', status: 'online' },
  { id: 'cam3', name: '原料仓库', location: '仓储区', status: 'online' },
  { id: 'cam4', name: '成品仓库', location: '仓储区', status: 'maintenance' },
  { id: 'cam5', name: '控制室', location: '办公区', status: 'online' },
  { id: 'cam6', name: '厂区大门', location: '厂区入口', status: 'online' },
];

export default function VideoDetail() {
  const navigate = useNavigate();
  const videoRef = useRef<HTMLVideoElement>(null);
  const hlsRef = useRef<Hls | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedCamera, setSelectedCamera] = useState(cameraList[0]);
  
  const hlsUrl = "https://b8fc4668842a6315bca4cb5dc8149512.livehwc4.com/jtspydb.gstscc.cn/live/8bb6f27e-0850-41b4-9a50-e76c0edb0018.m3u8";
  
  useEffect(() => {
    document.title = "视频监控详情 - 银杏酮酯原料药数字孪生平台";
    
    // 初始化视频流
    const initVideoStream = () => {
      const videoElement = videoRef.current;
      
      if (!videoElement) return;
      
      // 清理之前的HLS实例
      if (hlsRef.current) {
        hlsRef.current.destroy();
        hlsRef.current = null;
      }
      
      setIsLoading(true);
      setError(null);
      
      // 检查摄像头状态
      if (selectedCamera.status !== 'online') {
        setIsLoading(false);
        setError(`${selectedCamera.name} 当前不可用: ${getCameraStatusText(selectedCamera.status)}`);
        return;
      }
      
      // 检查是否支持HLS
      if (Hls.isSupported()) {
        try {
          const hls = new Hls({
            enableWorker: true,
            lowLatencyMode: true,
            backBufferLength: 90
          });
          
          hlsRef.current = hls;
          
          // 加载视频流
          hls.loadSource(hlsUrl);
          hls.attachMedia(videoElement);
          
          hls.on(Hls.Events.MANIFEST_PARSED, () => {
            setIsLoading(false);
            setError(null);
          });
          
          hls.on(Hls.Events.ERROR, (event, data) => {
            console.error('HLS错误:', data);
            setError(`视频加载失败: ${data.details}`);
            setIsLoading(false);
            
            // 显示错误提示
            toast.error(`视频监控错误: ${data.details}`, {
              duration: 5000
            });
            
            // 尝试恢复
            if (data.fatal) {
              switch(data.type) {case Hls.ErrorTypes.NETWORK_ERROR:
                  hls.startLoad();
                  break;
                case Hls.ErrorTypes.MEDIA_ERROR:
                  hls.recoverMediaError();
                  break;
                default:
                  hls.destroy();
                  hlsRef.current = null;
                  break;
              }
            }
          });
        } catch (err) {
          console.error('初始化HLS失败:', err);
          setError('初始化视频播放器失败');
          setIsLoading(false);
          toast.error('初始化视频播放器失败', { duration: 5000 });
        }
      } 
      // 原生支持HLS的情况 (如Safari)
      else if (videoElement.canPlayType('application/vnd.apple.mpegurl')) {
        videoElement.src = hlsUrl;
        videoElement.addEventListener('loadedmetadata', () => {
          setIsLoading(false);
          setError(null);
        });
        
        videoElement.addEventListener('error', (e) => {
          console.error('原生HLS播放错误:', e);
          setError('视频加载失败');
          setIsLoading(false);
          toast.error('视频加载失败', { duration: 5000 });
        });
      } 
      // 不支持HLS的情况
      else {
        setError('您的浏览器不支持HLS视频流');
        setIsLoading(false);
        toast.error('您的浏览器不支持HLS视频流', { duration: 5000 });
      }
    };
    
    initVideoStream();
    
    // 组件卸载时清理
    return () => {
      if (hlsRef.current) {
        hlsRef.current.destroy();
        hlsRef.current = null;
      }
    };
  }, [selectedCamera, hlsUrl]);
  
  // 摄像头切换处理
  const handleCameraChange = (camera: typeof cameraList[0]) => {
    if (camera.status === 'online' && selectedCamera.id !== camera.id) {
      setSelectedCamera(camera);
      toast.info(`正在切换到 ${camera.name} 摄像头`);
    } else if (camera.status !== 'online') {
      toast.error(`${camera.name} 摄像头当前不可用: ${getCameraStatusText(camera.status)}`);
    }
  };
  
  // 获取摄像头状态样式
  const getCameraStatusStyle = (status: string) => {
    switch(status) {
      case 'online': return 'bg-green-500/20 text-green-400';
      case 'offline': return 'bg-red-500/20 text-red-400';
      case 'maintenance': return 'bg-amber-500/20 text-amber-400';
      default: return 'bg-slate-500/20 text-slate-400';
    }
  };
  
  const getCameraStatusText = (status: string) => {
    switch(status) {
      case 'online': return '在线';
      case 'offline': return '离线';
      case 'maintenance': return '维护中';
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
        <h1 className="text-xl font-bold text-blue-300">视频监控详情</h1>
        <div></div>
      </div>
      
      {/* 主要内容 */}
      <main className="p-6 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* 摄像头列表 */}
          <div className="lg:col-span-1">
            <h3 className="text-lg font-semibold text-blue-300 mb-4 flex items-center gap-2">
              <i className="fa fa-list-ul text-blue-400"></i> 摄像头列表
            </h3>
            
            <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-2">
              {cameraList.map(camera => (
                <div 
                  key={camera.id} 
                  className={`flex items-center justify-between p-3 rounded-lg border border-slate-700/50 cursor-pointer transition-all hover:border-blue-500/70 hover:bg-slate-800/50 ${selectedCamera.id === camera.id ? 'border-blue-500/70 bg-blue-900/20' : ''}`}
                  onClick={() => handleCameraChange(camera)}
                >
                  <div>
                    <div className="text-white font-medium">{camera.name}</div>
                    <div className="text-slate-400 text-sm">{camera.location}</div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getCameraStatusStyle(camera.status)}`}>
                      {getCameraStatusText(camera.status)}
                    </span>
                    {selectedCamera.id === camera.id && (
                      <i className="fa fa-check text-blue-400"></i>
                    )}
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-6 bg-slate-800/30 rounded-lg p-4 border border-slate-700/50">
              <h4 className="text-slate-300 mb-3 text-sm font-medium">操作说明</h4>
              <ul className="text-sm text-slate-400 space-y-2 list-disc pl-5">
                <li>点击摄像头名称切换监控画面</li>
                <li>维护中和离线状态的摄像头无法切换</li>
                <li>视频加载可能需要几秒钟时间，请耐心等待</li>
                <li>如遇视频无法播放，请尝试刷新页面或更换浏览器</li>
              </ul>
            </div>
          </div>
          
          {/* 视频播放区域 */}
          <div className="lg:col-span-2">
            <h3 className="text-lg font-semibold text-blue-300 mb-4 flex items-center gap-2">
              <i className="fa fa-video-camera text-blue-400"></i> 实时监控画面
            </h3>
            
            <div className="relative rounded-lg overflow-hidden bg-slate-800 aspect-video border border-slate-700/50">
              {/* HLS视频流 */}
              <video 
                ref={videoRef}
                className="w-full h-full object-contain"
                controls
                autoPlay
                muted
                playsInline
              >
                您的浏览器不支持HTML5视频播放。
              </video>
              
              {/* 加载状态 */}
              {isLoading && (
                <div className="absolute inset-0 bg-black/70 flex flex-col items-center justify-center">
                  <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-3"></div>
                  <span className="text-white text-sm">加载视频流中...</span>
                </div>
              )}
              
              {/* 错误状态 */}
              {error && (
                <div className="absolute inset-0 bg-black/70 flex flex-col items-center justify-center p-4 text-center">
                  <i className="fa fa-exclamation-triangle text-red-500 text-2xl mb-3"></i>
                  <span className="text-white text-sm">{error}</span>
                  <button 
                    onClick={() => window.location.reload()}
                    className="mt-4 text-xs bg-blue-600 hover:bg-blue-500 text-white px-3 py-1 rounded"
                  >
                    重试
                  </button>
                </div>
              )}
              
              {/* 视频状态指示 */}
              {!error && !isLoading && (
                <div className="absolute top-2 left-2 bg-black/50 text-white text-xs px-2 py-1 rounded flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
                  <span>实时监控</span>
                </div>
              )}
              
              {/* 摄像头名称 */}
              {!error && (
                <div className="absolute bottom-2 left-2 bg-black/50 text-white text-xs px-2 py-1 rounded">
                  {selectedCamera.name} ({selectedCamera.location})
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}