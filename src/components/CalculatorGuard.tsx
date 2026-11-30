import React, { useState, useEffect } from 'react';
import { 
  Zap, 
  ShieldCheck, 
  Video, 
  Play, 
  X, 
  ExternalLink,
  Info
} from 'lucide-react';
import { useSubscription } from '../context/SubscriptionContext';

interface CalculatorGuardProps {
  toolName: string;
  toolUrduName?: string;
  children: React.ReactNode;
}

export const CalculatorGuard: React.FC<CalculatorGuardProps> = ({ 
  toolName, 
  toolUrduName, 
  children 
}) => {
  const { recordCalculatorUse } = useSubscription();
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [videoUrl, setVideoUrl] = useState<string>(() => {
    try {
      const saved = localStorage.getItem(`goinfoev_demo_video_${toolName}`);
      return saved || 'https://www.youtube.com/embed/dQw4w9WgXcQ'; // Default placeholder / demo video
    } catch {
      return 'https://www.youtube.com/embed/dQw4w9WgXcQ';
    }
  });

  useEffect(() => {
    recordCalculatorUse(toolName);
  }, [toolName]);

  const handleSaveVideoUrl = (newUrl: string) => {
    setVideoUrl(newUrl);
    try {
      localStorage.setItem(`goinfoev_demo_video_${toolName}`, newUrl);
    } catch {
      // ignore
    }
  };

  return (
    <div className="space-y-4">
      {/* Top Banner & Calculator Demo Button */}
      <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 text-white p-3 sm:px-4 rounded-2xl shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3 border border-emerald-500/30">
        <div className="flex items-center gap-2.5 text-xs sm:text-sm">
          <span className="p-1.5 rounded-xl bg-white/20 text-white shrink-0">
            <ShieldCheck className="w-4 h-4" />
          </span>
          <span>
            <strong>Free &amp; Unlimited Access:</strong> All EV calculation engines are fully unlocked and free for everyone.
          </span>
        </div>

        <button
          onClick={() => setDemoModalOpen(true)}
          className="px-3.5 py-1.5 rounded-xl bg-white text-emerald-900 font-extrabold text-xs shadow-md hover:bg-emerald-50 transition-all cursor-pointer flex items-center gap-1.5 shrink-0"
        >
          <Video className="w-4 h-4 text-emerald-600" />
          <span>Calculator Demo</span>
        </button>
      </div>

      {/* Calculator Content */}
      <div>{children}</div>

      {/* Demo Video Modal */}
      {demoModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 space-y-5 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                  <Play className="w-5 h-5 fill-current" />
                </div>
                <div>
                  <h3 className="text-base font-black text-slate-900">{toolName} - Video Demo</h3>
                  <p className="text-xs text-slate-500">Watch the tutorial video for this calculator</p>
                </div>
              </div>
              <button
                onClick={() => setDemoModalOpen(false)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Video Player / Embed */}
            <div className="aspect-video w-full rounded-2xl bg-slate-950 overflow-hidden border border-slate-200 shadow-inner flex items-center justify-center">
              {videoUrl.includes('youtube.com') || videoUrl.includes('youtu.be') ? (
                <iframe
                  src={videoUrl.replace('watch?v=', 'embed/').replace('youtu.be/', 'youtube.com/embed/')}
                  title={`${toolName} Demo Video`}
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <div className="text-center p-6 space-y-3">
                  <Video className="w-12 h-12 text-emerald-400 mx-auto opacity-80" />
                  <p className="text-xs text-slate-300">Custom video URL configured:</p>
                  <a
                    href={videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-colors"
                  >
                    <span>Open Demo Link</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600 flex items-center justify-between">
              <span className="font-medium">Video Link Source: Active for {toolName}</span>
              <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">Ready</span>
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setDemoModalOpen(false)}
                className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs transition-colors cursor-pointer"
              >
                Close Demo
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
