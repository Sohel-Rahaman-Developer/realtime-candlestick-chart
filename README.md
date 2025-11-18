# 🚀 Advanced Trading System - Real-Time Candlestick Chart

A professional-grade trading terminal built with Next.js 16, featuring real-time candlestick charts, technical indicators, and a modern glassmorphic UI.

> **⚠️ Disclaimer:** This is a **dummy practice project** created for learning and demonstration purposes. All trading data is **simulated** using dummy JSON files and does not reflect real market conditions. This project is **NOT intended for actual trading** or financial decisions.

---

## 👨‍💻 About the Developer

**Sohel Rahman**  
Full Stack Developer with extensive experience in frontend development

- **Expertise:** React, Next.js, TypeScript, UI/UX Design
- **Specialization:** Frontend Development, Modern Web Applications
- **Experience:** More proficient in frontend compared to backend
- **Focus:** Building responsive, animated, and user-centric interfaces

---

## 📋 Project Overview

This is a **dummy trading system** that simulates a professional trading platform with real-time candle updates, technical analysis indicators, and interactive charts. The project demonstrates advanced frontend capabilities including:

- Real-time data visualization
- Complex state management
- Chart integrations
- Responsive design patterns
- Modern animation techniques

### ⚡ Key Features

✅ **Real-Time Candlestick Charts** - Live price updates with intra-candle movements  
✅ **Multiple Timeframes** - 1m, 5m, 15m, 1h, 4h, 1D support  
✅ **Technical Indicators** - EMA (20, 50), Bollinger Bands, RSI, MACD  
✅ **Live Countdown Timer** - Shows time remaining for next candle  
✅ **Interactive Trading Panel** - Buy/Sell interface with order management  
✅ **Order Book & Recent Trades** - Real-time order depth visualization  
✅ **Responsive Design** - Works seamlessly on desktop, tablet, and mobile  
✅ **Dark Mode UI** - Professional trading terminal aesthetic  
✅ **Fullscreen Support** - Distraction-free chart viewing  

---

## 🛠️ Tech Stack

### **Frontend Framework**
- **Next.js 16** (Latest version with Turbopack)
- **React 18** with Server Components
- **TypeScript** for type safety

### **Styling & UI**
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - High-quality UI components
- **Framer Motion** - Advanced animations and transitions
- **Lucide React** - Modern icon library

### **Charts & Data Visualization**
- **lightweight-charts** (TradingView library) - Professional candlestick charts
- Custom technical indicator calculations

### **State Management**
- React Hooks (`useState`, `useEffect`, `useRef`, `useCallback`)
- Real-time data streaming with intervals

---

## 📦 Dependencies & Packages

### **Core Dependencies**

{
"next": "^16.0.3",
"react": "^18.x",
"react-dom": "^18.x",
"typescript": "^5.x",
"lightweight-charts": "^4.x",
"framer-motion": "^11.x",
"lucide-react": "^0.x",
"tailwindcss": "^3.x",
"class-variance-authority": "^0.x",
"clsx": "^2.x",
"tailwind-merge": "^2.x"
}


### **Development Dependencies**

{
"@types/node": "^20.x",
"@types/react": "^18.x",
"@types/react-dom": "^18.x",
"autoprefixer": "^10.x",
"postcss": "^8.x",
"eslint": "^8.x",
"eslint-config-next": "^16.x"
}


---

## 🚀 Installation & Setup

### **Prerequisites**

- Node.js 18.x or higher
- npm or yarn package manager

### **Step 1: Clone the Repository**

git clone <repository-url>
cd trading-system


### **Step 2: Install Dependencies**

npm install

or
yarn install

or
pnpm install


### **Step 3: Install shadcn/ui Components**

Initialize shadcn/ui
npx shadcn@latest init

Add required components
npx shadcn@latest add button
npx shadcn@latest add dropdown-menu


### **Step 4: Run Development Server**

npm run dev

or
yarn dev

or
pnpm dev


Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📁 Project Structure

trading-system/
├── src/
│ ├── app/
│ │ ├── page.tsx # Home page
│ │ ├── trading/
│ │ │ └── page.tsx # Trading terminal page
│ │ ├── layout.tsx # Root layout
│ │ └── globals.css # Global styles
│ ├── components/
│ │ ├── ui/ # shadcn/ui components
│ │ │ ├── button.tsx
│ │ │ └── dropdown-menu.tsx
│ │ ├── AdvancedTradingChart.tsx # Main chart component
│ │ ├── EnhancedTradingPanel.tsx # Trading panel
│ │ ├── EnhancedOrderBook.tsx # Order book
│ │ ├── RecentTrades.tsx # Recent trades
│ │ └── LivePriceTicker.tsx # Live price display
│ ├── types/
│ │ └── trading.ts # TypeScript interfaces
│ ├── utils/
│ │ └── indicators.ts # Technical indicator calculations
│ └── data/
│ └── dummyData.ts # Dummy JSON data generation
├── public/ # Static assets
├── tailwind.config.ts # Tailwind configuration
├── tsconfig.json # TypeScript configuration
├── next.config.js # Next.js configuration
├── package.json # Dependencies
└── README.md # This file


---

## 🎯 How to Use

### **1. Access Trading Terminal**

Navigate to `/trading` route or click "Start Trading" from the home page.

### **2. Select Timeframe**

Click the timeframe dropdown (default: 1 Minute) to change candle intervals:
- **1m** - 1 Minute candles
- **5m** - 5 Minute candles
- **15m** - 15 Minute candles
- **1h** - 1 Hour candles
- **4h** - 4 Hour candles
- **1D** - Daily candles

### **3. Toggle Indicators**

Click indicator buttons to show/hide technical analysis:
- **EMA 20** - 20-period Exponential Moving Average (Blue)
- **EMA 50** - 50-period Exponential Moving Average (Yellow)
- **BB** - Bollinger Bands (Purple)
- **RSI** - Relative Strength Index (Pink)
- **MACD** - Moving Average Convergence Divergence (Green)

### **4. Real-Time Features**

- **Live Price Updates** - Prices update every second within current candle
- **Countdown Timer** - Shows time remaining until next candle
- **OHLC Display** - Hover over chart to see Open, High, Low, Close values
- **Volume Bars** - Displayed at bottom of chart

### **5. Trading Panel**

- Switch between **Buy** and **Sell** tabs
- Choose **Limit** or **Market** order types
- Enter price and amount
- Use percentage buttons (25%, 50%, 75%, 100%)
- Place orders (simulation only)

### **6. Order Book**

View real-time buy and sell orders with:
- Price levels
- Order amounts
- Total value
- Bid-ask spread

### **7. Recent Trades**

Monitor latest executed trades with timestamps and prices.

---

## 🔧 Key Libraries Explained

### **1. lightweight-charts**

Professional charting library by TradingView for financial data visualization.

**Used for:**
- Candlestick charts
- Line charts (indicators)
- Histogram charts (volume, MACD)
- Real-time data updates
- Crosshair interaction

**Documentation:** [https://tradingview.github.io/lightweight-charts/](https://tradingview.github.io/lightweight-charts/)

### **2. Framer Motion**

Production-ready animation library for React.

**Used for:**
- Page transitions
- Component animations
- Hover effects
- Loading states
- Smooth UI interactions

**Documentation:** [https://www.framer.com/motion/](https://www.framer.com/motion/)

### **3. shadcn/ui**

Collection of re-usable components built with Radix UI and Tailwind CSS.

**Used for:**
- Dropdown menus
- Buttons
- Consistent component styling
- Accessibility features

**Documentation:** [https://ui.shadcn.com/](https://ui.shadcn.com/)

### **4. Tailwind CSS**

Utility-first CSS framework for rapid UI development.

**Used for:**
- Responsive design
- Custom color schemes
- Layout management
- Dark mode support

**Documentation:** [https://tailwindcss.com/](https://tailwindcss.com/)

---

## 📊 Dummy Data Information

All data in this project is **completely simulated** and generated using algorithms:

### **Data Generation Methods**

1. **Candlestick Data** (`src/data/dummyData.ts`)
   - Generated using `generateRealisticCandles()` function
   - Uses mathematical formulas (sine waves, random walks) for realistic price movements
   - Creates OHLC (Open, High, Low, Close) values
   - Includes volume data

2. **Real-Time Updates**
   - Intra-candle price ticks every second
   - New candle creation at exact timeframe intervals
   - Simulated volatility and momentum

3. **Order Book**
   - Dummy bid and ask orders
   - Random price levels and amounts
   - Updates in real-time (simulated)

4. **Technical Indicators**
   - Calculated from generated candle data
   - Uses standard financial formulas
   - Includes EMA, SMA, RSI, MACD, Bollinger Bands

### **No Real API Used**

- ❌ No connection to real exchanges
- ❌ No WebSocket connections
- ❌ No backend API calls
- ✅ 100% frontend simulation
- ✅ Dummy JSON-like data structures

---

## 🎨 UI/UX Features

### **Design Principles**

- **Glassmorphism** - Modern translucent UI elements
- **Dark Theme** - Professional trading terminal aesthetic
- **Responsive Layout** - Adapts to all screen sizes
- **Micro-interactions** - Smooth animations and transitions
- **Information Hierarchy** - Clear data organization

### **Color Scheme**

- **Background:** Slate 950/900 gradients
- **Green (Bullish):** #10b981
- **Red (Bearish):** #ef4444
- **Blue (Indicators):** #3b82f6, #6366f1
- **Accent Colors:** Teal, Purple, Pink, Yellow

---

## 🐛 Known Limitations

This is a **practice project** with the following limitations:

1. **No Real Trading** - All orders are simulated
2. **No Data Persistence** - Data resets on page reload
3. **No User Authentication** - Open access for demo purposes
4. **No Backend** - Purely frontend implementation
5. **Dummy Data** - Not connected to real market data
6. **No Risk Management** - Educational purposes only

---

## 🚧 Future Enhancements (Potential)

- [ ] Add more technical indicators (Ichimoku, Fibonacci)
- [ ] Implement drawing tools (trend lines, horizontal lines)
- [ ] Add alerts and notifications
- [ ] Chart comparison (multiple symbols)
- [ ] Export chart as image
- [ ] Dark/Light theme toggle
- [ ] Multi-language support
- [ ] Mobile-optimized gestures

---

## 📝 Development Scripts

Development server (with hot reload)
npm run dev

Build for production
npm run build

Start production server
npm run start

Lint code
npm run lint

Type checking
npm run type-check


---

## 🤝 Contributing

This is a personal practice project, but suggestions and improvements are welcome!

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## ⚠️ Important Disclaimers

1. **Not Financial Advice** - This project is for educational purposes only
2. **No Real Trading** - Do not use this for actual trading decisions
3. **Dummy Data** - All data is simulated and not real market data
4. **No Warranty** - Provided "as is" without any guarantees
5. **Practice Only** - Intended for learning frontend development

---

## 📞 Contact

**Sohel Rahman**  
Full Stack Developer (Frontend Specialist)

- GitHub: [@sohelrahman](https://github.com/sohelrahman)
- LinkedIn: [Sohel Rahman](https://linkedin.com/in/sohel-rahman)
- Email: sohel.rahman@example.com

---

## 🙏 Acknowledgments

- **TradingView** - For the lightweight-charts library
- **shadcn** - For beautiful UI components
- **Vercel** - For Next.js framework
- **Framer** - For animation library
- **Tailwind Labs** - For Tailwind CSS

---

## 📚 Learning Resources

If you want to learn more about the technologies used:

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Lightweight Charts Docs](https://tradingview.github.io/lightweight-charts/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Framer Motion Guide](https://www.framer.com/motion/introduction/)

---

**⭐ If you found this project helpful, please consider giving it a star!**

---

*Last Updated: November 2025*