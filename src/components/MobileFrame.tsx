import React, { useState, useEffect } from 'react';
import { Wifi, Battery, Signal, Smartphone, Monitor, ShieldCheck, AlertTriangle } from 'lucide-react';

interface MobileFrameProps {
  children: React.ReactNode;
  isMobileFrame: boolean;
  onToggleFrame: () => void;
  activeScreenName?: string;
  simulatedViolationsCount?: number;
  onSimulateViolation?: () => void;
}

export const MobileFrame: React.FC<MobileFrameProps> = ({
  children,
  isMobileFrame,
  onToggleFrame,
  activeScreenName,
  simulatedViolationsCount = 0,
  onSimulateViolation,
}) => {
  const [currentTime, setCurrentTime] = useState<string>('08:15');

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const hours = String(now.getHours()).padStart(2, '0');
      const mins = String(now.getMinutes()).padStart(2, '0');
      setCurrentTime(`${hours}:${mins}`);
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  if (!isMobileFrame) {
    return (
      <div className="w-full min-h-screen bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-100 flex flex-col font-sans transition-colors duration-200">
        <div className="max-w-7xl mx-auto w-full flex-1 flex flex-col p-2 sm:p-4 md:p-6">
          {children}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-2 sm:p-6 select-none transition-all">
      {/* Phone Shell */}
      <div className="relative w-full max-w-[420px] h-[860px] bg-slate-900 rounded-[48px] p-3 shadow-2xl border-4 border-slate-700/80 ring-1 ring-white/10 flex flex-col overflow-hidden">
        {/* Notch & Camera Pill */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 z-50 w-36 h-6 bg-slate-950 rounded-b-2xl flex items-center justify-center gap-3">
          <div className="w-3 h-3 rounded-full bg-slate-800 border border-slate-700"></div>
          <div className="w-12 h-1 bg-slate-800 rounded-full"></div>
        </div>

        {/* Status Bar */}
        <div className="w-full h-8 pt-1 px-6 flex items-center justify-between text-xs text-slate-200 z-40 bg-slate-900/90 backdrop-blur-md">
          <span className="font-semibold tracking-tight">{currentTime}</span>
          <div className="flex items-center gap-1.5 text-[11px]">
            {simulatedViolationsCount > 0 ? (
              <span className="flex items-center gap-1 text-amber-400 font-bold animate-pulse px-1.5 py-0.5 rounded bg-amber-400/10">
                <AlertTriangle className="w-3 h-3" />
                {simulatedViolationsCount}x Warning
              </span>
            ) : (
              <span className="flex items-center gap-1 text-emerald-400 text-[10px] bg-emerald-400/10 px-1.5 py-0.5 rounded font-medium">
                <ShieldCheck className="w-3 h-3" />
                SEM Active
              </span>
            )}
            <Signal className="w-3.5 h-3.5" />
            <Wifi className="w-3.5 h-3.5" />
            <div className="flex items-center gap-0.5">
              <span className="text-[10px] font-mono">88%</span>
              <Battery className="w-4 h-4 text-emerald-400 fill-emerald-400/30" />
            </div>
          </div>
        </div>

        {/* Screen Content Container */}
        <div className="relative flex-1 bg-slate-50 overflow-y-auto overflow-x-hidden rounded-[36px] flex flex-col scrollbar-thin scrollbar-thumb-slate-300">
          {children}
        </div>

        {/* Home Indicator Bar */}
        <div className="w-full h-5 pt-1.5 flex justify-center items-center bg-slate-900 z-40">
          <div className="w-32 h-1 bg-slate-600 rounded-full"></div>
        </div>
      </div>
    </div>
  );
};
