
import React from 'react';
import { MacroAnalysis } from '../types';
import { AnalysisGauge } from './AnalysisGauge';
import { AlertTriangle, BarChart3, Globe, Zap, Crosshair, ShieldCheck, Info } from 'lucide-react';

interface AnalysisDisplayProps {
  analysis: MacroAnalysis | null;
}

export const AnalysisDisplay: React.FC<AnalysisDisplayProps> = ({ analysis }) => {
  if (!analysis) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-slate-600 p-12 text-center border border-dashed border-slate-800 rounded-xl bg-slate-900/30">
        <ShieldCheck className="w-16 h-16 mb-4 opacity-20" />
        <h3 className="text-lg font-medium mb-2 uppercase tracking-widest font-mono">Hệ Thống Sẵn Sàng</h3>
        <p className="text-sm max-w-xs font-mono opacity-50">Tải lên biểu đồ & dữ liệu để khởi tạo phân tích Sentinel CMT.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-12">
      
      {/* Top Section: Gauge and Core Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-4">
          <AnalysisGauge score={analysis.sentimentScore} />
        </div>
        <div className="lg:col-span-8 flex flex-col justify-center bg-slate-900 border border-slate-800 rounded-xl p-8 relative overflow-hidden shadow-xl">
          <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
            <Globe className="w-32 h-32 text-gold-500" />
          </div>
          <h3 className="text-[10px] font-mono text-gold-500 uppercase tracking-[0.3em] mb-3 flex items-center gap-2">
            <Info className="w-3 h-3" /> Kết Luận Hội Tụ
          </h3>
          <p className="text-xl md:text-2xl font-light text-slate-100 leading-relaxed italic">
            "{analysis.coreSummary}"
          </p>
        </div>
      </div>

      {/* Synthesized Report - The Masterpiece */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-950 border border-gold-500/20 rounded-xl p-8 shadow-2xl relative">
        <div className="absolute top-0 left-0 w-1 h-full bg-gold-600/50"></div>
        <div className="flex items-center gap-3 mb-6">
          <Zap className="w-6 h-6 text-gold-500" />
          <h3 className="text-lg font-bold text-slate-100 uppercase tracking-widest font-mono">Báo Cáo Tổng Hợp (Vĩ Mô & Kỹ Thuật)</h3>
        </div>
        <div className="text-slate-300 leading-relaxed text-base font-sans whitespace-pre-line bg-slate-950/40 p-6 rounded-lg border border-slate-800">
          {analysis.synthesizedReport}
        </div>
      </div>

      {/* Multi-Timeframe Technical Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { label: 'Biểu đồ D1', content: analysis.technicalAnalysis.d1, color: 'text-blue-400' },
          { label: 'Biểu đồ H4', content: analysis.technicalAnalysis.h4, color: 'text-purple-400' },
          { label: 'Biểu đồ H1', content: analysis.technicalAnalysis.h1, color: 'text-emerald-400' }
        ].map((item, idx) => (
          <div key={idx} className="bg-slate-900/50 border border-slate-800 rounded-xl p-5 hover:bg-slate-900 transition-colors">
            <div className="flex items-center gap-2 mb-3">
              <BarChart3 className={`w-4 h-4 ${item.color}`} />
              <h4 className={`text-xs font-bold uppercase tracking-widest ${item.color}`}>{item.label}</h4>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed italic">{item.content}</p>
          </div>
        ))}
      </div>

      {/* Impact Analysis Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-6">
          <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
            <Globe className="w-4 h-4" /> Bối Cảnh Ngắn Hạn
          </h3>
          <p className="text-sm text-slate-300 leading-relaxed">{analysis.shortTermImpact}</p>
        </div>
        <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-6">
          <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
            <Globe className="w-4 h-4" /> Triển Vọng Trung Hạn
          </h3>
          <p className="text-sm text-slate-300 leading-relaxed">{analysis.mediumTermImpact}</p>
        </div>
      </div>

      {/* Action Plan Section */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-lg">
        <div className="bg-slate-950/80 px-6 py-4 border-b border-slate-800 flex justify-between items-center">
          <h3 className="text-[10px] font-mono text-slate-400 uppercase tracking-[0.3em] flex items-center gap-2">
            <Crosshair className="w-4 h-4 text-red-500" /> Chiến Lược Giao Dịch
          </h3>
          <span className="text-[9px] text-slate-600 font-mono">CMT STRATEGY ENGINE</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-800">
          <div className="p-8 group hover:bg-green-500/5 transition-colors">
            <h4 className="text-green-500 font-black text-sm mb-4 uppercase tracking-tighter flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              Thiết Lập Phe Mua (Buyer Setup)
            </h4>
            <div className="text-sm text-slate-200 leading-relaxed">{analysis.buyerAction}</div>
          </div>
          <div className="p-8 group hover:bg-red-500/5 transition-colors">
            <h4 className="text-red-500 font-black text-sm mb-4 uppercase tracking-tighter flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
              Thiết Lập Phe Bán (Seller Setup)
            </h4>
            <div className="text-sm text-slate-200 leading-relaxed">{analysis.sellerAction}</div>
          </div>
        </div>
      </div>

      {/* Risk Alert */}
      <div className="bg-red-950/10 border border-red-500/20 rounded-xl p-6 flex gap-5 items-start">
        <div className="p-3 bg-red-500/20 rounded-lg">
          <AlertTriangle className="w-6 h-6 text-red-500" />
        </div>
        <div>
          <h3 className="text-xs font-bold text-red-500 uppercase tracking-[0.2em] mb-2">Cảnh Báo Rủi Ro & Quản Trị Vốn</h3>
          <p className="text-sm text-red-200/70 leading-relaxed font-mono">
            {analysis.riskWarning}
          </p>
        </div>
      </div>

    </div>
  );
};
