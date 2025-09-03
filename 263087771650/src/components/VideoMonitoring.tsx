import { useState, useEffect, useRef } from 'react';
import Hls from 'hls.js';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';
import DetailModal from './DetailModal';

// 摄像头列表数据
const cameraList = [
  { id: 'cam1', name: '反应釜区域', location: '生产车间A区', status: 'online' },
  { id: 'cam2', name: '精馏塔区域', location: '生产车间B区', status: 'online' },
  { id: 'cam3', name: '原料仓库', location: '仓储区', status: 'online' },
  { id: 'cam4', name: '成品仓库', location: '仓储区', status: 'maintenance' },
  { id: 'cam5', name: '控制室', location: '办公区', status: 'online' },
  { id: 'cam6', name: '厂区大门', location: '厂区入口', status: 'online' },
];

export default function VideoMonitoring() {
  const navigate = useNavigate();
  const videoRef = useRef<HTMLVideoElement>(null);
  const hlsRef = useRef<Hls | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const selectedCamera = cameraList[0];
  
  const hlsUrl = "https://b8fc4668842a6315bca4cb5dc8149512.livehwc4.com/jtspydb.gstscc.cn/live/8bb6f27e-0850-41b4-9a50-e76c0edb0018.m3u8";

  // 初始化HLS视频流
  useEffect(() => {
    const videoElement = videoRef.current;
    
    if (!videoElement) return;
    
    // 清理函数
    const cleanup = () => {
      if (hlsRef.current) {
        hlsRef.current.destroy();
        hlsRef.current = null;
      }
    };
    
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
            switch(data.type) {
              case Hls.ErrorTypes.NETWORK_ERROR:
                hls.startLoad();
                break;
              case Hls.ErrorTypes.MEDIA_ERROR:
                hls.recoverMediaError();
                break;
              default:
                cleanup();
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
    
    // 组件卸载时清理
    return () => {
      cleanup();
    };
  }, [hlsUrl]);

  return (
     <div className="bg-slate-900/70 border border-blue-800 rounded-lg p-4 shadow-lg shadow-blue-900/20 h-[320px]">
       <div className="flex justify-between items-center mb-4">
           <h2 className="text-white font-semibold flex items-center gap-2">
           <i className="fa fa-video-camera"></i> 视频监控
         </h2>
         <button 
             className="text-white hover:text-blue-300 text-xs bg-blue-900/30 hover:bg-blue-800/40 px-2 py-1 rounded transition-colors flex items-center gap-1"
           onClick={() => navigate('/video-detail')}
         >
           查看详情 <i className="fa fa-angle-right"></i>
         </button>
       </div>
       
       <div className="relative rounded-lg overflow-hidden bg-slate-800 aspect-video">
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
   );
 }