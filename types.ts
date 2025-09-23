export interface ArchitecturalPlan {
  id: number;
  name: string;
  architect: string;
  price: number; // in USD
  previewImage: string; // URL or data URL for the preview image
  fullPlanFile: File | null; // The actual file object for download, null for mock data
  purchased: boolean;
}

export interface WalletState {
  address: string;
  chainId: string | null;
}

export type AppView = 'marketplace' | 'dashboard';