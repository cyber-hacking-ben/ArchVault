
import React from 'react';
import type { ArchitecturalPlan } from '../types';
import { PlanCard } from './PlanCard';

interface MarketplaceProps {
  plans: ArchitecturalPlan[];
  onBuyClick: (plan: ArchitecturalPlan) => void;
  onDownloadClick: (plan: ArchitecturalPlan) => void;
}

export const Marketplace: React.FC<MarketplaceProps> = ({ plans, onBuyClick, onDownloadClick }) => {
  return (
    <div>
      <h2 className="text-3xl font-bold text-navy mb-2">Architectural Plans Marketplace</h2>
      <p className="text-slate-500 mb-8">Browse and purchase professionally designed architectural plans on the Base blockchain.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {plans.map((plan) => (
          <PlanCard key={plan.id} plan={plan} onBuyClick={onBuyClick} onDownloadClick={onDownloadClick} />
        ))}
      </div>
    </div>
  );
};
   