# BlockchainBeats - AI Music & Blockchain Demo

A Next.js demonstration application showcasing how recording artists can monetize AI-generated music using blockchain technology.

## 🎵 Features

- **AI Music Generation**: Create unique music tracks from text prompts
- **Dual Blockchain Payment**: Support for both Solana (SOL) and custom ArtistCoin tokens
- **Artist Dashboard**: Analytics and revenue tracking for artists
- **Wallet Integration**: Mock wallet connections for both payment methods
- **Audio Player**: Built-in music player with waveform controls
- **Responsive Design**: Modern UI with TailwindCSS and animations

## 🚀 Quick Start

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   ```

3. **Open in Browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📱 Demo Flow

### For Artists Meeting Presentation:

1. **Home Page** (`/`)
   - Overview of the platform concept
   - Explanation of dual blockchain models
   - Clear value proposition

2. **Music Generator** (`/generate`)
   - Enter music prompts (e.g., "lofi hip-hop beat")
   - Watch AI generate demo tracks
   - Preview audio with built-in player
   - Initiate purchase flow

3. **Pricing Models** (`/pricing`)
   - Compare Solana vs ArtistCoin benefits
   - Understand blockchain payment advantages
   - See feature comparisons

4. **Artist Dashboard** (`/dashboard`)
   - View revenue analytics
   - Track generation statistics
   - Monitor blockchain transactions
   - Export capabilities

## 🔧 Technical Stack

- **Frontend**: Next.js 14 with App Router
- **Styling**: TailwindCSS with custom animations
- **Charts**: Recharts for analytics visualization
- **Audio**: Custom audio player component
- **Icons**: Lucide React
- **Notifications**: React Hot Toast

## 🎯 Demo Data

The application includes comprehensive mock data:

- **24 AI tracks generated**
- **12 ArtistCoin purchases**
- **7 Solana purchases**
- **10,200 ArtistCoin balance**
- **1.2 SOL revenue**

## 🔐 Blockchain Integration

### Solana Network
- Uses Solana devnet for demonstrations
- Phantom wallet integration (mocked)
- Fast, low-cost transactions
- Public blockchain benefits

### Custom ArtistCoin
- Artist-specific token economy
- Fan community features
- Direct artist support
- Exclusive benefits system

## 🎨 UI/UX Highlights

- **Modern Design**: Clean, professional interface
- **Responsive Layout**: Works on all device sizes
- **Interactive Elements**: Hover effects and animations
- **Loading States**: Smooth transition animations
- **Toast Notifications**: User feedback for all actions
- **Demo Indicators**: Clear labeling of simulation features

## 🔄 Mock API Endpoints

- `POST /api/music/generate` - AI music generation
- `POST /api/purchase` - Blockchain purchase simulation

## 🎪 Demo Features

- **Simulated AI Generation**: 2-second delay with realistic responses
- **Mock Blockchain Transactions**: 90% success rate with realistic timing
- **Wallet Connection Simulation**: No real wallets required
- **Sample Audio Files**: Placeholder audio for demonstrations
- **Analytics Dashboard**: Realistic charts and statistics

## 🚀 Production Considerations

For a production deployment, you would need to:

1. **Integrate Real AI Music API** (e.g., Suno, AIVA, or custom model)
2. **Connect to Actual Blockchain Networks**
3. **Implement Real Wallet Integrations**
4. **Add User Authentication & Database**
5. **Set up Payment Processing**
6. **Add Content Delivery Network for Audio Files**
7. **Implement Real-time Analytics**

## 📝 Environment Variables

Copy `.env.example` to `.env.local` and configure:

```env
# AI Music API Configuration
NEXT_PUBLIC_AI_MUSIC_API_URL=https://api.example.com/generate-music
AI_MUSIC_API_KEY=your_ai_music_api_key_here

# Blockchain Configuration
NEXT_PUBLIC_SOLANA_RPC_URL=https://api.devnet.solana.com
NEXT_PUBLIC_CUSTOM_TOKEN_CONTRACT=your_custom_token_contract_address

# Artist Configuration
NEXT_PUBLIC_ARTIST_WALLET=your_artist_wallet_address
NEXT_PUBLIC_ARTIST_NAME=Demo Artist
```

## 🎯 Perfect for Artist Meetings

This demo is specifically designed for artist presentations:

- **No Setup Required**: Works immediately with `npm run dev`
- **Realistic Interactions**: All features are fully functional
- **Professional Appearance**: Modern, polished interface
- **Clear Value Proposition**: Obvious benefits for artists
- **Interactive Demo**: Hands-on experience with all features
- **Safe Environment**: No real money or blockchain interactions

## 🤝 Contributing

This is a demonstration project. For production use, consider:

- Adding comprehensive error handling
- Implementing proper security measures
- Adding unit and integration tests
- Setting up CI/CD pipelines
- Adding monitoring and logging

## 📄 License

This project is for demonstration purposes. Please ensure you have proper licenses for any AI music generation services and blockchain integrations in production use.