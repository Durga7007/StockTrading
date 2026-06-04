# Real-Time Stock Market Prediction & Algorithmic Trading Simulation

A full-stack web application for simulating stock trading with an integrated machine learning prediction engine.

## Features

- **Real-Time Data**: Fetches live stock data using `yfinance`.
- **ML Predictions**: Predicts next day's closing price using Linear Regression.
- **Trading Simulation**: Buy/Sell stocks with a virtual wallet.
- **Portfolio Management**: Track your holdings and P/L.
- **Interactive Charts**: Candlestick/Area charts for market analysis.

## Tech Stack

- **Backend**: Python, Flask, SQLAlchemy, Scikit-Learn, Pandas.
- **Frontend**: React (Vite), TailwindCSS, Recharts.
- **Database**: SQLite (default), extensible to MySQL.

## Project Structure

```
StockTradingSim/
├── backend/            # Flask API & ML logic
│   ├── app/
│   │   ├── api/        # API Routes
│   │   ├── services/   # Business logic (Data, ML, Trading)
│   │   └── models.py   # Database models
│   ├── run.py          # Entry point
│   └── requirements.txt
├── frontend/           # React App
│   ├── src/
│   │   ├── components/ # UI Components
│   │   └── App.jsx     # Main Layout
│   └── package.json
└── README.md
```

## Setup Instructions

### Prerequisites
- Python 3.8+
- Node.js 16+

### 1. Backend Setup

Navigate to the `backend` directory:
```bash
cd backend
```

Create a virtual environment (optional but recommended):
```bash
python -m venv venv
# Windows
venv\Scripts\activate
# Mac/Linux
source venv/bin/activate
```

Install dependencies:
```bash
pip install -r requirements.txt
```

Run the server:
```bash
python run.py
```
 The backend will start on `http://127.0.0.1:5000`.

### 2. Frontend Setup

Navigate to the `frontend` directory:
```bash
cd frontend
```

Install dependencies:
```bash
npm install
```

Start the development server:
```bash
npm run dev
```
The frontend will start on `http://localhost:5173`.

## Usage

1. Open the frontend URL.
2. The dashboard will load with default symbol `AAPL`.
3. Use the search bar to find other stocks (e.g., `GOOG`, `TSLA`).
4. View the "AI Prediction" box to see the forecasted price.
5. Use the "Make a Trade" form to buy stocks.
6. Check the "Portfolio" tab to see your holdings and profit/loss.

## API Endpoints

- `GET /api/market/<symbol>`: Responds with historical data.
- `GET /api/predict/<symbol>`: Responds with ML prediction.
- `POST /api/trade`: Executes a trade.
- `GET /api/portfolio/<user_id>`: Returns user portfolio.
