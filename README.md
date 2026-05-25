# 🧠 AI Model Analytics Dashboard

A sleek, real-time AI performance analytics dashboard built with **React** and **Recharts**. Visualizes model training metrics, accuracy curves, loss charts, and prediction distributions.

![Dashboard Preview](https://img.shields.io/badge/React-18-61dafb?style=flat&logo=react) ![Recharts](https://img.shields.io/badge/Recharts-2.10-8884d8?style=flat) ![License](https://img.shields.io/badge/License-MIT-green?style=flat)

---

## ✨ Features

- **Live clock** — updates every second to simulate real-time data
- **Metric cards** — accuracy, total predictions, latency, and F1 score at a glance
- **Accuracy curve** — train vs validation accuracy over training epochs (line chart)
- **Loss curve** — cross-entropy loss per epoch with gradient fill (area chart)
- **Prediction distribution** — interactive donut chart with hover effects
- **Model leaderboard** — version-by-version accuracy comparison with progress bars
- **Dark theme** — polished dark UI with smooth animations
- **Fully responsive** — works on desktop, tablet, and mobile

---

## 🚀 Getting Started

### Prerequisites
- Node.js v16 or higher
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/ai-analytics-dashboard.git

# Navigate into the project
cd ai-analytics-dashboard

# Install dependencies
npm install

# Start the development server
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000).

---

## 🏗️ Tech Stack

| Tool | Purpose |
|------|---------|
| React 18 | UI framework |
| Recharts | Charts and data visualization |
| Google Fonts (Syne + DM Sans) | Typography |
| CSS-in-JS (inline styles) | Styling |

---

## 📁 Project Structure

```
src/
├── components/
│   ├── MetricCard.jsx        # KPI summary card
│   ├── AccuracyChart.jsx     # Train/val accuracy line chart
│   ├── LossChart.jsx         # Loss curve area chart
│   ├── PredictionPieChart.jsx # Donut chart with interactive legend
│   └── ModelLeaderboard.jsx  # Model version comparison table
├── App.jsx                   # Main layout & data orchestration
├── index.js                  # React entry point
└── index.css                 # Global reset & body styles
```

---

## 🔌 Extending with Real Data

To connect this to a real ML model, replace the static data arrays in each chart component with API calls. For example:

```js
// In AccuracyChart.jsx, replace static `data` with:
const [data, setData] = useState([]);

useEffect(() => {
  fetch('https://your-ml-api.com/training-metrics')
    .then(res => res.json())
    .then(setData);
}, []);
```

Compatible backends: **Hugging Face**, **MLflow**, **Weights & Biases**, **FastAPI**, **Flask**.

---

## 🌐 Deploy

```bash
# Build for production
npm run build

# Deploy to Vercel (easiest)
npx vercel
```

Or drag the `build/` folder to [Netlify Drop](https://app.netlify.com/drop).

---

## 📄 License

MIT — free to use, modify, and distribute.

---

⭐ If you found this useful, give it a star on GitHub!
