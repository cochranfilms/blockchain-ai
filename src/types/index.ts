export interface MusicTrack {
  id: string;
  title: string;
  prompt: string;
  genre: string;
  duration: number;
  audioUrl: string;
  previewUrl: string;
  price: number;
  currency: 'SOL' | 'ARTIST';
  createdAt: Date;
  isPurchased: boolean;
}

export interface WalletBalance {
  sol: number;
  artistCoin: number;
}

export interface Transaction {
  id: string;
  type: 'purchase' | 'generation';
  trackId?: string;
  amount: number;
  currency: 'SOL' | 'ARTIST';
  status: 'pending' | 'completed' | 'failed';
  timestamp: Date;
}

export interface DashboardStats {
  totalTracksGenerated: number;
  totalPurchases: number;
  artistCoinPurchases: number;
  solanaPurchases: number;
  totalRevenue: {
    sol: number;
    artistCoin: number;
  };
  artistCoinBalance: number;
}

export interface GenerateRequest {
  prompt: string;
  genre?: string;
  duration?: number;
}
