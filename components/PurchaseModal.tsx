import React, { useState, useEffect } from 'react';
import type { ArchitecturalPlan } from '../types';
import { PLATFORM_FEE_PERCENT } from '../constants';

interface PurchaseModalProps {
  plan: ArchitecturalPlan;
  onClose: () => void;
  onConfirm: () => (() => void) | undefined;
}

export const PurchaseModal: React.FC<PurchaseModalProps> = ({ plan, onClose, onConfirm }) => {
  const [isConfirming, setIsConfirming] = useState(false);
  
  const platformFee = (plan.price * PLATFORM_FEE_PERCENT) / 100;
  const total = plan.price; // In a real app, this USD amount would be converted to a crypto equivalent (e.g., USDC) for the transaction.
  
  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  const handleConfirmClick = () => {
    setIsConfirming(true);
    const cleanup = onConfirm();
    // No need to call cleanup here, as App.tsx will handle it when the component unmounts or state changes
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md transform transition-all" onClick={e => e.stopPropagation()}>
        <div className="p-8">
          <h2 className="text-2xl font-bold text-navy mb-4">Confirm Purchase</h2>
          
          <div className="bg-slate-100 rounded-lg p-4 mb-6">
            <div className="flex items-center gap-4">
              <img src={plan.previewImage} alt={plan.name} className="w-24 h-24 object-cover rounded-md flex-shrink-0"/>
              <div>
                <h3 className="font-semibold text-lg text-slate-800">{plan.name}</h3>
                <p className="text-sm text-slate-500">by {plan.architect}</p>
              </div>
            </div>
          </div>
          
          <div className="space-y-3 text-sm mb-6">
            <div className="flex justify-between items-center">
              <span className="text-slate-500">Price</span>
              <span className="font-medium text-slate-800">${plan.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
            </div>
             <div className="flex justify-between items-center text-slate-500">
              <span>Platform Fee ({PLATFORM_FEE_PERCENT}%)</span>
              <span className="font-medium text-slate-800">${platformFee.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
            </div>
            <div className="border-t border-slate-200 my-2"></div>
            <div className="flex justify-between items-center text-lg">
              <span className="font-bold text-slate-900">Total</span>
              <span className="font-bold text-base-blue">${total.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
            </div>
          </div>
          
          <div className="space-y-2">
             <button
                onClick={handleConfirmClick}
                disabled={isConfirming}
                className="w-full bg-base-blue text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition-colors disabled:bg-slate-400 disabled:cursor-wait flex justify-center items-center"
              >
                {isConfirming ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Confirming transaction...
                  </>
                ) : (
                  'Confirm and Pay'
                )}
             </button>
             <button
                onClick={onClose}
                disabled={isConfirming}
                className="w-full text-center py-3 text-slate-500 font-medium hover:bg-slate-100 rounded-lg transition-colors"
              >
                Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};