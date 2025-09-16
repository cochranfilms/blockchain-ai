import { MusicTrack, DashboardStats, Transaction } from '@/types';

// Mock MP3 URLs for demo purposes
export const DEMO_TRACKS: MusicTrack[] = [
  {
    id: '1',
    title: 'Lofi Hip-Hop Chill',
    prompt: 'lofi hip-hop beat with vinyl crackle',
    genre: 'Lofi Hip-Hop',
    duration: 180,
    audioUrl: 'https://www.soundjay.com/misc/sounds/bell-ringing-05.mp3',
    previewUrl: 'https://www.soundjay.com/misc/sounds/bell-ringing-05.mp3',
    price: 0.1,
    currency: 'SOL',
    createdAt: new Date('2024-01-15'),
    isPurchased: false,
  },
  {
    id: '2',
    title: 'Reggae Sunset Vibes',
    prompt: 'reggae style track with island drums',
    genre: 'Reggae',
    duration: 210,
    audioUrl: 'https://www.soundjay.com/misc/sounds/bell-ringing-05.mp3',
    previewUrl: 'https://www.soundjay.com/misc/sounds/bell-ringing-05.mp3',
    price: 50,
    currency: 'ARTIST',
    createdAt: new Date('2024-01-14'),
    isPurchased: false,
  },
  {
    id: '3',
    title: 'Electronic Dance Energy',
    prompt: 'upbeat electronic dance music',
    genre: 'EDM',
    duration: 240,
    audioUrl: 'https://www.soundjay.com/misc/sounds/bell-ringing-05.mp3',
    previewUrl: 'https://www.soundjay.com/misc/sounds/bell-ringing-05.mp3',
    price: 0.05,
    currency: 'SOL',
    createdAt: new Date('2024-01-13'),
    isPurchased: false,
  },
];

export const MOCK_DASHBOARD_STATS: DashboardStats = {
  totalTracksGenerated: 24,
  totalPurchases: 19,
  artistCoinPurchases: 12,
  solanaPurchases: 7,
  totalRevenue: {
    sol: 1.2,
    artistCoin: 600,
  },
  artistCoinBalance: 10200,
};

export const MOCK_TRANSACTIONS: Transaction[] = [
  {
    id: 'tx1',
    type: 'purchase',
    trackId: '1',
    amount: 0.1,
    currency: 'SOL',
    status: 'completed',
    timestamp: new Date('2024-01-15T10:30:00'),
  },
  {
    id: 'tx2',
    type: 'purchase',
    trackId: '2',
    amount: 50,
    currency: 'ARTIST',
    status: 'completed',
    timestamp: new Date('2024-01-14T15:45:00'),
  },
  {
    id: 'tx3',
    type: 'generation',
    amount: 10,
    currency: 'ARTIST',
    status: 'completed',
    timestamp: new Date('2024-01-13T09:15:00'),
  },
];

// Mock wallet balances
export const MOCK_WALLET_BALANCE = {
  sol: 5.0,
  artistCoin: 10000,
};

// Function to generate a random track based on prompt
export function generateMockTrack(prompt: string): MusicTrack {
  const genres = ['Lofi Hip-Hop', 'Reggae', 'EDM', 'Jazz', 'Rock', 'Classical'];
  const randomGenre = genres[Math.floor(Math.random() * genres.length)];
  
  return {
    id: `track_${Date.now()}`,
    title: `AI Generated: ${prompt.slice(0, 20)}...`,
    prompt,
    genre: randomGenre,
    duration: Math.floor(Math.random() * 120) + 120, // 2-4 minutes
    audioUrl: 'https://www.soundjay.com/misc/sounds/bell-ringing-05.mp3',
    previewUrl: 'https://www.soundjay.com/misc/sounds/bell-ringing-05.mp3',
    price: Math.random() > 0.5 ? Math.random() * 0.2 + 0.05 : Math.floor(Math.random() * 100) + 25,
    currency: Math.random() > 0.5 ? 'SOL' : 'ARTIST',
    createdAt: new Date(),
    isPurchased: false,
  };
}
