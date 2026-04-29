import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card } from './Card';
import { Button } from './Button';
import { X, CheckCircle2, ShieldCheck, CreditCard } from 'lucide-react';
import { formatCurrency } from '../../lib/utils';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  item: {
    name: string;
    description: string;
    price: number;
    image?: string;
  };
  type: 'vehicle' | 'recharge';
  onConfirm: () => void;
}

export const BookingModal = ({ isOpen, onClose, title, item, type, onConfirm }: BookingModalProps) => {
  const [step, setStep] = useState<'details' | 'payment' | 'success'>('details');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleConfirm = () => {
    setStep('payment');
  };

  const handlePay = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setStep('success');
      onConfirm();
    }, 2000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-black/40 backdrop-blur-sm p-0 sm:p-4">
      <motion.div 
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        className="w-full max-w-lg bg-bg rounded-t-[32px] sm:rounded-[32px] overflow-hidden"
      >
        <div className="p-6 relative">
          <button onClick={onClose} className="absolute right-6 top-6 h-8 w-8 bg-white rounded-full flex items-center justify-center shadow-soft">
            <X size={18} className="text-gray-400" />
          </button>

          <AnimatePresence mode="wait">
            {step === 'details' && (
              <motion.div 
                key="details"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6 pt-4"
              >
                <div>
                   <h2 className="text-2xl font-bold">{title}</h2>
                   <p className="text-sm text-gray-500">Resumo da sua solicitação</p>
                </div>

                <Card className="flex gap-4 p-4 items-center">
                  {item.image && (
                    <div className="h-16 w-16 bg-gray-50 rounded-xl overflow-hidden shrink-0">
                      <img src={item.image} alt="" className="object-cover h-full w-full" referrerPolicy="no-referrer" />
                    </div>
                  )}
                  <div>
                    <h3 className="font-bold">{item.name}</h3>
                    <p className="text-xs text-gray-500">{item.description}</p>
                  </div>
                </Card>

                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500 font-medium">Subtotal</span>
                    <span className="text-sm font-bold">{formatCurrency(item.price)}</span>
                  </div>
                  <div className="flex justify-between items-center text-primary">
                    <span className="text-sm font-medium">Taxa de reserva antecipada</span>
                    <span className="text-sm font-bold">+ {formatCurrency(item.price * 0.05)}</span>
                  </div>
                  <div className="pt-4 border-t border-gray-100 flex justify-between items-center">
                    <span className="text-lg font-bold text-dark">Total a pagar</span>
                    <span className="text-xl font-bold text-primary">{formatCurrency(item.price * 1.05)}</span>
                  </div>
                </div>

                <div className="bg-blue-50 p-4 rounded-2xl flex gap-3">
                   <ShieldCheck className="text-blue-500 shrink-0" size={20} />
                   <p className="text-[11px] text-blue-600 font-medium leading-relaxed">
                     Ao confirmar, o valor será debitado do seu cartão cadastrado. {type === 'recharge' ? 'Caso não utilize a estação no horário agendado, a reserva expirará sem reembolso.' : 'O veículo ficará bloqueado para você por 30 minutos até a retirada.'}
                   </p>
                </div>

                <Button className="w-full h-14" onClick={handleConfirm}>Continuar para pagamento</Button>
              </motion.div>
            )}

            {step === 'payment' && (
              <motion.div 
                key="payment"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6 pt-4"
              >
                 <div>
                   <h2 className="text-2xl font-bold text-dark">Pagamento</h2>
                   <p className="text-sm text-gray-500">Selecione o método de pagamento</p>
                </div>

                <div className="space-y-3">
                   <div className="flex items-center justify-between p-4 bg-white rounded-2xl border-2 border-primary shadow-soft">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                           <CreditCard size={20} />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-dark">Cartão de Crédito</p>
                          <p className="text-[10px] text-gray-400 font-medium">•••• •••• •••• 4242</p>
                        </div>
                      </div>
                      <div className="h-5 w-5 bg-primary rounded-full flex items-center justify-center">
                        <div className="h-2 w-2 bg-white rounded-full" />
                      </div>
                   </div>

                   <button className="w-full flex items-center gap-3 p-4 bg-white rounded-2xl border border-gray-100 text-gray-400">
                      <div className="h-10 w-10 bg-gray-50 rounded-xl flex items-center justify-center">
                         <span className="font-bold text-xs">PIX</span>
                      </div>
                      <span className="text-xs font-bold">Pagar com PIX</span>
                   </button>
                </div>

                <Button 
                  className="w-full h-14" 
                  loading={isProcessing}
                  onClick={handlePay}
                >
                  Confirmar Pagamento de {formatCurrency(item.price * 1.05)}
                </Button>
              </motion.div>
            )}

            {step === 'success' && (
              <motion.div 
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center space-y-6 py-10"
              >
                 <div className="h-24 w-24 bg-primary/20 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 size={48} className="text-primary" />
                 </div>
                 <div className="space-y-2">
                    <h2 className="text-2xl font-bold">Reserva Confirmada!</h2>
                    <p className="text-sm text-gray-500 px-10">O comprovante foi enviado para o seu e-mail. {type === 'vehicle' ? 'Vá ao pátio para retirar seu veículo.' : 'Sua vaga está garantida na estação selecionada.'}</p>
                 </div>
                 <Button className="w-full h-14" onClick={onClose}>Ver no Dashboard</Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};
