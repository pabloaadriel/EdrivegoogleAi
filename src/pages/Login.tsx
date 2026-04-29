import React, { useState } from 'react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Zap } from 'lucide-react';

interface LoginProps {
  onLogin: () => void;
}

export const Login = ({ onLogin }: LoginProps) => {
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    setLoading(true);
    // Simulando delay de autenticação
    setTimeout(() => {
      setLoading(false);
      onLogin();
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center px-8 pt-20 pb-10 max-w-lg mx-auto relative overflow-hidden">
      {/* Elementos de fundo decorativos */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -mr-32 -mt-32 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/5 rounded-full -ml-32 -mb-32 blur-3xl" />

      {/* Logo e Branding */}
      <div className="flex flex-col items-center space-y-4 mb-16 relative z-10">
        <div className="h-20 w-20 bg-primary/10 rounded-3xl flex items-center justify-center shadow-soft animate-in zoom-in duration-700">
           <Zap size={40} className="text-primary fill-primary/20" />
        </div>
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight text-dark">e<span className="text-primary">Drive</span></h1>
          <p className="text-gray-400 font-medium text-sm mt-1">Mobilidade para quem move o futuro</p>
        </div>
      </div>

      {/* Formulário de Login */}
      <Card className="w-full p-8 space-y-6 relative z-10 border border-gray-50 shadow-xl">
        <div className="space-y-2">
          <h2 className="text-xl font-bold text-dark">Bem-vindo de volta!</h2>
          <p className="text-sm text-gray-500 font-medium">Acesse sua conta para gerenciar seu veículo e recargas.</p>
        </div>

        <div className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1">E-mail</label>
            <input 
              type="email" 
              placeholder="seu@email.com" 
              defaultValue="motorista@edrive.com.br"
              className="w-full h-12 bg-bg border-none rounded-2xl px-4 text-sm font-medium focus:ring-2 focus:ring-primary/20 outline-none transition-all"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1">Senha</label>
            <input 
              type="password" 
              placeholder="••••••••" 
              defaultValue="123456"
              className="w-full h-12 bg-bg border-none rounded-2xl px-4 text-sm font-medium focus:ring-2 focus:ring-primary/20 outline-none transition-all"
            />
          </div>
        </div>

        <Button 
          className="w-full h-14 text-lg" 
          onClick={handleLogin}
          disabled={loading}
        >
          {loading ? (
             <div className="flex items-center gap-2">
               <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
               <span>Entrando...</span>
             </div>
          ) : (
            'Entrar na conta'
          )}
        </Button>

        <div className="text-center pt-2">
          <button className="text-sm font-semibold text-primary hover:underline">Esqueci minha senha</button>
        </div>
      </Card>

      <div className="mt-auto pt-10 text-center relative z-10">
        <p className="text-gray-400 text-sm font-medium">Ainda não tem conta?</p>
        <button className="text-primary font-bold mt-1">Torne-se um parceiro eDrive</button>
      </div>
    </div>
  );
};
