import React from 'react';
import type { ArchitecturalPlan } from '../types';
import { CheckIcon } from './icons/CheckIcon';

interface PlanCardProps {
  plan: ArchitecturalPlan;
  onBuyClick: (plan: ArchitecturalPlan) => void;
  onDownloadClick: (plan: ArchitecturalPlan) => void;
}

export const PlanCard: React.FC<PlanCardProps> = ({ plan, onBuyClick, onDownloadClick }) => {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden transition-all hover:shadow-lg hover:-translate-y-1">
      <div className="relative">
        <img className="w-full h-56 object-cover" src={plan.previewImage} alt={plan.name} />
         <div className="absolute top-3 right-3 bg-slate-900 bg-opacity-70 text-white text-lg font-bold px-4 py-2 rounded-md">
            ${plan.price.toLocaleString()}
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-navy mb-1">{plan.name}</h3>
        <div className="flex items-center gap-2 text-sm text-slate-500 mb-4">
          <span>by {plan.architect}</span>
          <span className="text-green-500"><CheckIcon /></span>
          <span className="text-green-600 font-medium">Verified</span>
        </div>
        
        {plan.purchased ? (
           <button
             onClick={() => onDownloadClick(plan)}
             className="w-full bg-green-600 text-white font-semibold py-3 rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center gap-2 disabled:bg-gray-400"
             disabled={!plan.fullPlanFile} // Disable if mock data has no file
           >
            {plan.fullPlanFile ? 'Download Plan' : 'Download (Unavailable)'}
           </button>
        ) : (
          <button
            onClick={() => onBuyClick(plan)}
            className="w-full bg-base-blue text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Buy Now
          </button>
        )}
      </div>
    </div>
  );
};