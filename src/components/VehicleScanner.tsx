import React, { useState, useRef } from 'react';
import { Camera, Upload, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { Button } from './ui/Button';
import { analyzeVehicleImage } from '../services/geminiService';
import { motion, AnimatePresence } from 'motion/react';

export const VehicleScanner = () => {
  const [isScanning, setIsScanning] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [urlInput, setUrlInput] = useState('');

  const handleUrlAnalysis = async () => {
    if (!urlInput) return;
    
    setIsScanning(true);
    setError(null);
    setResult(null);
    setPreview(urlInput);

    try {
      // In a real app, we might need to proxy this to avoid CORS or use search grounding
      // For this demo, we'll tell the user we're analyzing the URL
      const analysis = await analyzeVehicleImage(undefined, undefined, urlInput);
      setResult(analysis);
    } catch (err: any) {
      setError(err.message || 'Erro ao analisar URL.');
    } finally {
      setIsScanning(false);
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Preview
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result as string);
    };
    reader.readAsDataURL(file);

    // Analysis
    setIsScanning(true);
    setError(null);
    setResult(null);

    const base64Reader = new FileReader();
    base64Reader.onload = async () => {
      try {
        const base64 = (base64Reader.result as string).split(',')[1];
        const analysis = await analyzeVehicleImage(base64, file.type);
        setResult(analysis || "Não foi possível identificar o veículo.");
      } catch (err: any) {
        setError(err.message || 'Erro inesperado.');
      } finally {
        setIsScanning(false);
      }
    };
    base64Reader.readAsDataURL(file);
  };

  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 space-y-4">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
          <Camera size={20} />
        </div>
        <div>
          <h3 className="text-sm font-bold text-dark">Identificador de Veículo IA</h3>
          <p className="text-[10px] text-gray-400 font-medium tracking-tight uppercase">Powered by Gemini 1.5 Flash</p>
        </div>
      </div>

      <div className="space-y-2">
        <div 
          onClick={() => fileInputRef.current?.click()}
          className="relative aspect-video rounded-2xl border-2 border-dashed border-gray-100 bg-gray-50/50 flex flex-col items-center justify-center cursor-pointer hover:border-primary/30 transition-all overflow-hidden"
        >
          {preview ? (
            <img src={preview} alt="Preview" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          ) : (
            <>
              <Upload className="text-gray-300 mb-2" size={24} />
              <p className="text-xs font-bold text-gray-400">Clique para enviar foto</p>
            </>
          )}
          
          {isScanning && (
            <div className="absolute inset-0 bg-white/60 backdrop-blur-[2px] flex flex-col items-center justify-center">
              <Loader2 className="text-primary animate-spin mb-2" size={24} />
              <p className="text-xs font-bold text-primary">Analisando...</p>
            </div>
          )}
        </div>

        <div className="flex gap-2">
          <input 
            type="text"
            placeholder="Ou cole a URL da imagem aqui"
            className="flex-1 h-10 bg-gray-50 border-none rounded-xl px-4 text-[11px] font-medium focus:ring-2 focus:ring-primary/20 outline-none transition-all border border-transparent focus:border-primary/20"
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
          />
          <Button 
            className="h-10 px-4 rounded-xl"
            onClick={handleUrlAnalysis}
            disabled={!urlInput || isScanning}
          >
            Analisar
          </Button>
        </div>
      </div>

      <input 
        type="file" 
        className="hidden" 
        ref={fileInputRef} 
        onChange={handleFileChange}
        accept="image/*"
      />

      <AnimatePresence>
        {result && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-green-50 p-4 rounded-2xl border border-green-100 space-y-2"
          >
            <div className="flex items-center gap-2 text-green-700">
              <CheckCircle2 size={16} />
              <p className="text-xs font-bold">Análise Concluída</p>
            </div>
            <p className="text-xs text-green-800 leading-relaxed font-medium">
              {result}
            </p>
          </motion.div>
        )}

        {error && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-red-50 p-4 rounded-2xl border border-red-100 flex items-center gap-2"
          >
            <AlertCircle className="text-red-500" size={16} />
            <p className="text-xs text-red-600 font-bold">{error}</p>
          </motion.div>
        )}
      </AnimatePresence>

      <Button 
        variant="ghost" 
        className="w-full text-[11px] h-9"
        onClick={() => {
          setPreview(null);
          setResult(null);
          setError(null);
        }}
        disabled={!preview || isScanning}
      >
        Limpar scanner
      </Button>
    </div>
  );
};
