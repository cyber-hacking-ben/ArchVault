
import { useState, useCallback, useEffect } from 'react';
import { ethers } from 'ethers';
import type { WalletState } from '../types';

declare global {
  interface Window {
    ethereum?: any;
  }
}

export const useWallet = () => {
  const [wallet, setWallet] = useState<WalletState | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const getProvider = () => {
    if (typeof window !== 'undefined' && window.ethereum) {
      return new ethers.BrowserProvider(window.ethereum);
    }
    return null;
  };

  const handleAccountsChanged = useCallback((accounts: string[]) => {
    if (accounts.length === 0) {
      disconnectWallet();
    } else if (wallet) {
      setWallet((prev) => (prev ? { ...prev, address: accounts[0] } : null));
    }
  }, [wallet]);

  const handleChainChanged = useCallback((chainId: string) => {
    if (wallet) {
      setWallet((prev) => (prev ? { ...prev, chainId } : null));
       window.location.reload(); // Recommended by Metamask on chain change
    }
  }, [wallet]);


  useEffect(() => {
    const eth = window.ethereum;
    if (eth) {
      eth.on('accountsChanged', handleAccountsChanged);
      eth.on('chainChanged', handleChainChanged);

      return () => {
        eth.removeListener('accountsChanged', handleAccountsChanged);
        eth.removeListener('chainChanged', handleChainChanged);
      };
    }
  }, [handleAccountsChanged, handleChainChanged]);

  const connectWallet = useCallback(async () => {
    setLoading(true);
    setError(null);
    const provider = getProvider();
    if (!provider) {
      setError("Wallet not found. Please install MetaMask or another Ethereum wallet.");
      setLoading(false);
      return;
    }

    try {
      const accounts = await provider.send('eth_requestAccounts', []);
      const network = await provider.getNetwork();
      
      if (accounts.length > 0) {
        setWallet({
          address: accounts[0],
          chainId: `0x${network.chainId.toString(16)}`,
        });
      }
    } catch (e: any) {
      console.error("Failed to connect wallet:", e);
      setError(e.message || "Failed to connect wallet.");
      setWallet(null);
    } finally {
      setLoading(false);
    }
  }, []);

  const disconnectWallet = useCallback(() => {
    setWallet(null);
    console.log("Wallet disconnected.");
  }, []);

  return { wallet, connectWallet, disconnectWallet, error, loading };
};
   