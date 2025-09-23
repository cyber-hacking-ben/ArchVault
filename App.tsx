
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { Marketplace } from './components/Marketplace';
import { ArchitectDashboard } from './components/ArchitectDashboard';
import { PurchaseModal } from './components/PurchaseModal';
import { useWallet } from './hooks/useWallet';
import type { ArchitecturalPlan, AppView } from './types';
import { MOCK_PLANS } from './constants';

const App: React.FC = () => {
  const [view, setView] = useState<AppView>('marketplace');
  const [plans, setPlans] = useState<ArchitecturalPlan[]>(MOCK_PLANS);
  const [selectedPlan, setSelectedPlan] = useState<ArchitecturalPlan | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const { wallet, connectWallet, disconnectWallet, error, loading: walletLoading } = useWallet();

  const handleBuyClick = (plan: ArchitecturalPlan) => {
    if (!wallet) {
      alert("Please connect your wallet to purchase a plan.");
      connectWallet();
      return;
    }
    setSelectedPlan(plan);
    setIsModalOpen(true);
  };

  const handleConfirmPurchase = useCallback(() => {
    if (!selectedPlan) return;
    
    console.log(`Simulating purchase for ${selectedPlan.name}...`);
    // In a real app, this would trigger a smart contract transaction.
    // For this demo, we simulate a 2-second delay for transaction confirmation.
    
    const transactionTimeout = setTimeout(() => {
      setPlans(prevPlans =>
        prevPlans.map(p =>
          p.id === selectedPlan.id ? { ...p, purchased: true } : p
        )
      );
      setIsModalOpen(false);
      setSelectedPlan(null);
      console.log("Purchase confirmed!");
    }, 2000);

    return () => clearTimeout(transactionTimeout);
  }, [selectedPlan]);

  const handleAddPlan = (newPlan: Omit<ArchitecturalPlan, 'id' | 'purchased'>) => {
    const planToAdd: ArchitecturalPlan = {
      ...newPlan,
      id: plans.length + 1,
      purchased: false,
    };
    setPlans(prevPlans => [planToAdd, ...prevPlans]);
    setView('marketplace');
  };

  const handleDownload = (plan: ArchitecturalPlan) => {
    if (plan.purchased && plan.fullPlanFile) {
      const url = URL.createObjectURL(plan.fullPlanFile);
      const a = document.createElement('a');
      a.href = url;
      a.download = plan.fullPlanFile.name;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } else {
      alert("Purchase required to download the full plan.");
    }
  };

  return (
    <div className="bg-slate-100 min-h-screen font-sans text-slate-900">
      <Header
        currentView={view}
        onViewChange={setView}
        wallet={wallet}
        onConnect={connectWallet}
        onDisconnect={disconnectWallet}
        loading={walletLoading}
      />
      <main className="container mx-auto px-4 py-8">
        {view === 'marketplace' && (
          <Marketplace
            plans={plans}
            onBuyClick={handleBuyClick}
            onDownloadClick={handleDownload}
          />
        )}
        {view === 'dashboard' && <ArchitectDashboard onAddPlan={handleAddPlan} />}
        {error && <p className="text-red-500 text-center mt-4">Error: {error}</p>}
      </main>
      {isModalOpen && selectedPlan && (
        <PurchaseModal
          plan={selectedPlan}
          onClose={() => setIsModalOpen(false)}
          onConfirm={handleConfirmPurchase}
        />
      )}
    </div>
  );
};

export default App;
   