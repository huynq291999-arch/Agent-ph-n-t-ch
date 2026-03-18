
import React, { useState } from 'react';
import { TerminalHeader } from './components/TerminalHeader';
import { InputPanel } from './components/InputPanel';
import { AnalysisDisplay } from './components/AnalysisDisplay';
import { analyzeMarketData } from './services/geminiService';
import { MacroAnalysis, AnalysisStatus } from './types';
import { AlertCircle, MousePointer2, Keyboard } from 'lucide-react';

function App() {
  const [status, setStatus] = useState<AnalysisStatus>(AnalysisStatus.IDLE);
  const [analysis, setAnalysis] = useState<MacroAnalysis | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleAnalyze = async (text: string, images: { h1?: string; h4?: string; d1?: string }) => {
    setStatus(AnalysisStatus.ANALYZING);
    setErrorMsg(null);
    setAnalysis(null);

    try {
      const startTime = Date.now();
      
      const result = await analyzeMarketData(text, images);
      
      const elapsed = Date.now() - startTime;
      const minDelay = 2000;
      
      if (elapsed < minDelay) {
        await new Promise(resolve => setTimeout(resolve, minDelay - elapsed));
      }

      setAnalysis(result);
      setStatus(AnalysisStatus.SUCCESS);
    } catch (error) {
      console.error(error);
      setStatus(AnalysisStatus.ERROR);
      setErrorMsg("Phân tích thất bại. Vui lòng kiểm tra lại dữ liệu đầu vào hoặc hình ảnh. Đảm bảo ảnh biểu đồ rõ nét.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-gold-500/30 selection:text-gold-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <TerminalHeader />

        <main className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Panel: Input & Controls */}
          <div className="lg:col-span-4 space-y-4">
            <InputPanel onAnalyze={handleAnalyze} status={status} />
            
            <div className="p-5 rounded-xl bg-slate-900/30 border border-slate-800/50 backdrop-blur-sm">
                 <h4 className="text-[10px] text-slate-500 font-mono mb-4 uppercase tracking-[0.2em] flex items-center gap-2">
                   <AlertCircle className="w-3 h-3 text-gold-600" /> Hướng dẫn tích hợp CMT
                 </h4>
                 <ul className="text-[11px] text-slate-400 space-y-3 font-mono leading-relaxed">
                    <li className="flex gap-2">
                      <span className="text-gold-500 shrink-0">01.</span>
                      <span>Chụp ảnh màn hình (Screenshot) biểu đồ TradingView của bạn.</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-gold-500 shrink-0">02.</span>
                      <span className="flex items-center gap-1">
                        Nhấn <Keyboard className="w-3 h-3 inline text-slate-500" /> <b className="text-slate-300 font-bold">Ctrl+V</b> để dán ảnh trực tiếp vào trạm (tự động điền ô trống).
                      </span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-gold-500 shrink-0">03.</span>
                      <span>Nhập dữ liệu Vĩ mô để AI Sentinel tìm điểm hội tụ (Confluence).</span>
                    </li>
                 </ul>
            </div>
          </div>

          {/* Right Panel: Comprehensive Analysis */}
          <div className="lg:col-span-8">
            {status === AnalysisStatus.ERROR && (
              <div className="bg-red-900/20 border border-red-500/50 text-red-200 p-6 rounded-xl mb-6 flex items-center gap-4 animate-in slide-in-from-top-4">
                <div className="w-12 h-12 bg-red-500/20 rounded-full flex items-center justify-center shrink-0">
                  <AlertCircle className="w-6 h-6 text-red-500" />
                </div>
                <div>
                  <h4 className="font-bold uppercase text-xs tracking-widest mb-1 text-red-400">Lỗi Hệ Thống</h4>
                  <p className="text-sm opacity-80">{errorMsg}</p>
                </div>
              </div>
            )}
            
            {status === AnalysisStatus.ANALYZING && !analysis && (
              <div className="h-[600px] flex flex-col items-center justify-center space-y-6 bg-slate-900/20 border border-slate-800 rounded-xl">
                 <div className="relative">
                    <div className="w-16 h-16 border-4 border-gold-500/10 border-t-gold-600 rounded-full animate-spin"></div>
                    <div className="absolute inset-0 flex items-center justify-center text-gold-500 font-mono text-[10px] font-bold">
                      AI
                    </div>
                 </div>
                 <div className="text-center">
                    <h3 className="text-lg font-bold text-slate-200 uppercase tracking-widest animate-pulse">Đang Quét Thị Trường</h3>
                    <p className="text-xs text-slate-500 font-mono mt-2">Đang xử lý hình ảnh & hội tụ CMT...</p>
                 </div>
              </div>
            )}

            <AnalysisDisplay analysis={analysis} />
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
