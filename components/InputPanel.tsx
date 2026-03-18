
import React, { useState } from 'react';
import { Play, RotateCcw, LayoutPanelLeft, ClipboardCopy } from 'lucide-react';
import { AnalysisStatus } from '../types';
import { ImageUploader } from './ImageUploader';

interface InputPanelProps {
  onAnalyze: (text: string, images: { h1?: string; h4?: string; d1?: string }) => void;
  status: AnalysisStatus;
}

export const InputPanel: React.FC<InputPanelProps> = ({ onAnalyze, status }) => {
  const [inputText, setInputText] = useState('');
  const [images, setImages] = useState<{ h1: string | null; h4: string | null; d1: string | null }>({
    h1: null,
    h4: null,
    d1: null,
  });

  const handleAnalyze = () => {
    if (inputText.trim() || images.h1 || images.h4 || images.d1) {
      onAnalyze(inputText, {
        h1: images.h1 || undefined,
        h4: images.h4 || undefined,
        d1: images.d1 || undefined,
      });
    }
  };

  const handleClear = () => {
    setInputText('');
    setImages({ h1: null, h4: null, d1: null });
  };

  const isAnalyzing = status === AnalysisStatus.ANALYZING;

  const handlePaste = (e: React.ClipboardEvent) => {
    const items = e.clipboardData?.items;
    if (!items) return;

    for (let i = 0; i < items.length; i++) {
      if (items[i].type.indexOf('image') !== -1) {
        const blob = items[i].getAsFile();
        if (blob) {
          const reader = new FileReader();
          reader.onloadend = () => {
            const base64 = (reader.result as string).split(',')[1];
            
            // Find first empty slot
            if (!images.d1) setImages(prev => ({ ...prev, d1: base64 }));
            else if (!images.h4) setImages(prev => ({ ...prev, h4: base64 }));
            else if (!images.h1) setImages(prev => ({ ...prev, h1: base64 }));
            else {
              // If all full, overwrite D1 as default or just do nothing? 
              // Let's overwrite D1 if all are full to show something happened
              setImages(prev => ({ ...prev, d1: base64 }));
            }
          };
          reader.readAsDataURL(blob);
        }
        // Prevent pasting the image as text if the textarea is focused
        e.preventDefault();
        break;
      }
    }
  };

  return (
    <div 
      onPaste={handlePaste}
      className="flex flex-col h-full bg-slate-900/50 border border-slate-800 rounded-xl overflow-hidden shadow-2xl"
    >
      <div className="bg-slate-900 px-4 py-3 border-b border-slate-800 flex justify-between items-center">
        <h2 className="text-sm font-semibold text-slate-300 font-mono uppercase tracking-wide flex items-center gap-2">
          <LayoutPanelLeft className="w-4 h-4 text-gold-500" />
          Trạm Phân Tích CMT
        </h2>
      </div>
      
      <div className="p-4 bg-slate-950/30 border-b border-slate-800">
        <div className="grid grid-cols-3 gap-3">
          <ImageUploader label="Khung D1" image={images.d1} onUpload={(val) => setImages(prev => ({...prev, d1: val}))} />
          <ImageUploader label="Khung H4" image={images.h4} onUpload={(val) => setImages(prev => ({...prev, h4: val}))} />
          <ImageUploader label="Khung H1" image={images.h1} onUpload={(val) => setImages(prev => ({...prev, h1: val}))} />
        </div>
        <div className="flex items-center justify-center gap-2 mt-3">
          <ClipboardCopy className="w-3 h-3 text-gold-600/50" />
          <p className="text-[9px] text-slate-600 uppercase tracking-widest font-mono">
            Copy ảnh TradingView & Dán trực tiếp vào ô
          </p>
        </div>
      </div>

      <div className="flex-grow p-0 relative">
        <textarea
          className="w-full h-full bg-transparent p-4 text-sm text-slate-300 font-mono resize-none focus:outline-none focus:ring-0 placeholder-slate-600"
          placeholder="// Nhập dữ liệu Vĩ mô (Ví dụ: CPI Hoa Kỳ tăng 0.3%, FED giữ nguyên lãi suất)..."
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          disabled={isAnalyzing}
        />
      </div>

      <div className="p-4 bg-slate-900 border-t border-slate-800 flex justify-between items-center gap-4">
        <button
          onClick={handleClear}
          disabled={isAnalyzing}
          className="p-2 text-slate-500 hover:text-slate-300 transition-colors disabled:opacity-30"
          title="Làm mới trạm"
        >
          <RotateCcw className="w-5 h-5" />
        </button>

        <button
          onClick={handleAnalyze}
          disabled={isAnalyzing || (!inputText.trim() && !images.h1 && !images.h4 && !images.d1)}
          className={`flex-1 flex items-center justify-center gap-2 py-3 px-6 rounded-lg font-bold uppercase tracking-wide text-sm transition-all
            ${isAnalyzing 
              ? 'bg-slate-800 text-slate-500 cursor-not-allowed' 
              : 'bg-gold-600 hover:bg-gold-500 text-slate-950 shadow-lg shadow-gold-600/20'
            }`}
        >
          {isAnalyzing ? (
            <div className="w-5 h-5 border-2 border-slate-500 border-t-transparent rounded-full animate-spin"></div>
          ) : (
            <>
              <Play className="w-4 h-4 fill-current" />
              Báo Cáo Sentinel
            </>
          )}
        </button>
      </div>
    </div>
  );
};
