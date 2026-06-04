export type Tab = 'home' | 'lab' | 'firmware';

export interface LEDProfile {
  id: string;
  name: string;
  color: string;
  lightClass: string;
  glowClass: string;
}

export interface CustomizerState {
  glowMode: 'steady' | 'pulse';
  bassBoostActive: boolean;
  filterLevel: number; // 0 to 100 for Bio-Hazard ANC
  coolingActive: boolean; // active liquid thermal status
  activeLedProfile: LEDProfile;
}

export interface CartItem {
  id: string; // unique cart entry id
  productId: string; // 'venom-x'
  name: string;
  basePrice: number;
  quantity: number;
  customization: {
    glowMode: 'steady' | 'pulse';
    ledColorName: string;
    ledColorCode: string;
    bassBoostActive: boolean;
    filterLevel: number;
  };
}

export interface FirmwareNode {
  version: string;
  status: 'current' | 'outdated' | 'updating' | 'complete';
  releaseDate: string;
  changelog: string[];
}
