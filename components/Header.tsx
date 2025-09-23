
import React from 'react';
import type { WalletState, AppView } from '../types';
import { WalletIcon } from './icons/WalletIcon';

interface HeaderProps {
  currentView: AppView;
  onViewChange: (view: AppView) => void;
  wallet: WalletState | null;
  onConnect: () => void;
  onDisconnect: () => void;
  loading: boolean;
}

export const Header: React.FC<HeaderProps> = ({ currentView, onViewChange, wallet, onConnect, onDisconnect, loading }) => {
  const formatAddress = (address: string) => `${address.slice(0, 6)}...${address.slice(-4)}`;

  const NavButton: React.FC<{ view: AppView; label: string }> = ({ view, label }) => (
    <button
      onClick={() => onViewChange(view)}
      className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
        currentView === view
          ? 'bg-base-blue text-white'
          : 'text-slate-500 hover:bg-slate-200'
      }`}
    >
      {label}
    </button>
  );

  return (
    <header className="bg-white shadow-sm sticky top-0 z-10">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2">
            <svg className="w-8 h-8 text-base-blue" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2L2 7V21H22V7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M22 7L12 12L2 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M12 12V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M16 14.5V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M8 14.5V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <h1 className="text-xl font-bold text-navy">ArchVault</h1>
          </div>
          <nav className="flex items-center gap-2 bg-slate-100 p-1 rounded-lg">
            <NavButton view="marketplace" label="Marketplace" />
            <NavButton view="dashboard" label="Architect Dashboard" />
          </nav>
        </div>

        <div className="flex items-center">
          {wallet ? (
            <div className="flex items-center gap-3">
              <div className="bg-slate-100 text-sm text-slate-700 font-mono px-3 py-2 rounded-md">
                {formatAddress(wallet.address)}
              </div>
              <button onClick={onDisconnect} className="text-sm text-slate-500 hover:text-navy">
                Disconnect
              </button>
            </div>
          ) : (
            <button
              onClick={onConnect}
              disabled={loading}
              className="bg-base-blue text-white px-4 py-2 rounded-md font-semibold text-sm flex items-center gap-2 hover:bg-blue-700 transition-colors disabled:bg-slate-400 disabled:cursor-not-allowed"
            >
              <WalletIcon />
              {loading ? 'Connecting...' : 'Connect Wallet'}
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
   