
import React, { useRef, useState } from 'react';
import { Image as ImageIcon, X, ClipboardPaste, MousePointerSquareDashed } from 'lucide-react';

interface ImageUploaderProps {
  label: string;
  image: string | null;
  onUpload: (base64: string | null) => void;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ label, image, onUpload }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isFocused, setIsFocused] = useState(false);

  const processFile = (file: File | undefined | null) => {
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = (reader.result as string).split(',')[1];
        onUpload(base64);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    processFile(file);
    // Reset input so the same file can be selected again if deleted
    if (e.target) e.target.value = '';
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    const items = e.clipboardData?.items;
    if (items) {
      for (let i = 0; i < items.length; i++) {
        if (items[i].type.indexOf('image') !== -1) {
          e.stopPropagation(); // Prevent bubbling to InputPanel
          const blob = items[i].getAsFile();
          processFile(blob);
          // Highlight success briefly
          if (containerRef.current) {
            containerRef.current.classList.add('ring-2', 'ring-gold-500');
            setTimeout(() => containerRef.current?.classList.remove('ring-2', 'ring-gold-500'), 500);
          }
          break;
        }
      }
    }
  };

  const handleClick = (e: React.MouseEvent) => {
    // If they click the "X" button, don't trigger upload
    if ((e.target as HTMLElement).closest('button')) return;
    
    // Focus the container to enable pasting immediately
    containerRef.current?.focus();
    
    // Also trigger file input as fallback
    fileInputRef.current?.click();
  };

  return (
    <div className="relative group">
      <div 
        ref={containerRef}
        tabIndex={0}
        onPaste={handlePaste}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        onClick={handleClick}
        className={`h-24 rounded-lg border-2 border-dashed transition-all flex flex-col items-center justify-center cursor-pointer overflow-hidden outline-none 
        ${image 
          ? 'border-gold-500/50 bg-gold-500/5' 
          : isFocused 
            ? 'border-gold-500 bg-gold-500/10 shadow-[0_0_15px_rgba(234,179,8,0.2)]' 
            : 'border-slate-800 bg-slate-900/50 hover:border-slate-700 hover:bg-slate-900'
        }`}
      >
        <input 
          ref={fileInputRef}
          type="file" 
          accept="image/*" 
          className="hidden" 
          onChange={handleFileChange} 
        />
        
        {image ? (
          <>
            <img src={`data:image/jpeg;base64,${image}`} alt={label} className="w-full h-full object-cover opacity-60" />
            <div className="absolute inset-0 flex items-center justify-center bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-opacity">
               <button 
                onClick={(e) => { e.stopPropagation(); onUpload(null); }} 
                className="p-2 bg-red-500 rounded-full text-white hover:bg-red-600 transform hover:scale-110 transition-all shadow-lg"
                title="Xóa ảnh"
               >
                 <X className="w-4 h-4" />
               </button>
            </div>
            <div className="absolute bottom-1 left-2 flex items-center gap-1">
              <span className="text-[10px] font-bold text-gold-400 uppercase drop-shadow-md bg-slate-950/50 px-1 rounded">{label}</span>
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center px-2 text-center pointer-events-none">
            <div className="flex items-center gap-1 mb-1">
              {isFocused ? (
                <ClipboardPaste className="w-5 h-5 text-gold-500 animate-bounce" />
              ) : (
                <MousePointerSquareDashed className="w-5 h-5 text-slate-600" />
              )}
            </div>
            <span className={`text-[10px] font-mono uppercase font-bold transition-colors ${isFocused ? 'text-gold-500' : 'text-slate-500'}`}>
              {label}
            </span>
            <span className="text-[8px] text-slate-600 font-mono mt-1 opacity-80">
              {isFocused ? 'SẴN SÀNG DÁN (CTRL+V)' : 'CLICK ĐỂ CHỌN HOẶC DÁN'}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
