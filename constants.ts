import type { ArchitecturalPlan } from './types';

export const PLATFORM_FEE_PERCENT = 10;
export const ADMIN_WALLET_ADDRESS = '0x1234567890123456789012345678901234567890'; // Hardcoded admin wallet

export const MOCK_PLANS: ArchitecturalPlan[] = [
  {
    id: 1,
    name: 'Modern Minimalist Villa',
    architect: 'Studio Synthesis',
    price: 1500,
    previewImage: 'https://picsum.photos/seed/villa/800/600',
    fullPlanFile: null,
    purchased: false,
  },
  {
    id: 2,
    name: 'Eco-Friendly Cabin',
    architect: 'GreenArch',
    price: 800,
    previewImage: 'https://picsum.photos/seed/cabin/800/600',
    fullPlanFile: null,
    purchased: false,
  },
  {
    id: 3,
    name: 'Urban Loft Conversion',
    architect: 'City Scapes',
    price: 2200,
    previewImage: 'https://picsum.photos/seed/loft/800/600',
    fullPlanFile: null,
    purchased: true, // Example of an already purchased plan
  },
  {
    id: 4,
    name: 'Coastal Beach House',
    architect: 'Oceanic Designs',
    price: 1900,
    previewImage: 'https://picsum.photos/seed/beach/800/600',
    fullPlanFile: null,
    purchased: false,
  },
   {
    id: 5,
    name: 'Suburban Family Home',
    architect: 'Legacy Homes',
    price: 1200,
    previewImage: 'https://picsum.photos/seed/suburban/800/600',
    fullPlanFile: null,
    purchased: false,
  },
  {
    id: 6,
    name: 'Skyscraper Concept',
    architect: 'Apex Structures',
    price: 5000,
    previewImage: 'https://picsum.photos/seed/skyscraper/800/600',
    fullPlanFile: null,
    purchased: false,
  },
];