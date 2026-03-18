import React from 'react';
import { ShieldAlert, TrendingUp, Activity } from 'lucide-react';

export const TerminalHeader: React.FC = () => {
  return (
    <header className="border-b border-slate-800 bg-slate-950 pb-6 pt-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-gold-600 rounded-lg shadow-lg shadow-gold-600/20">
            <ShieldAlert className="w-6 h-6 text-slate-900" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-100 tracking-tight font-mono">
              MACRO SENTINEL
            </h1>
            <p className="text-xs text-gold-500 tracking-widest uppercase font-semibold">
              Phân Tích Quỹ Đầu Tư Vàng
            </p>
          </div>
        </div>
        
        <div className="hidden md:flex gap-6 text-xs font-mono text-slate-500">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4" />
            <span>THEO DÕI XAU/USD</span>
          </div>
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4" />
            <span>RỦI RO: HOẠT ĐỘNG</span>
          </div>
          <div className="px-3 py-1 bg-slate-900 rounded border border-slate-800">
            v2.5.0-FLASH
          </div>
        </div>
      </div>
    </header>
  );
};