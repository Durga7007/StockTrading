import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Search } from 'lucide-react';
import StockChart from './StockChart';
import TradeForm from './TradeForm';

const Dashboard = () => {
    const [symbol, setSymbol] = useState('AAPL');
    const [searchQuery, setSearchQuery] = useState('AAPL');
    const [chartData, setChartData] = useState([]);
    const [currentPrice, setCurrentPrice] = useState(null);
    const [prediction, setPrediction] = useState(null);
    const [loading, setLoading] = useState(false);

    const fetchData = async () => {
        setLoading(true);
        try {
            const marketRes = await axios.get(`/api/market/${symbol}`);
            setChartData(marketRes.data.data);
            setCurrentPrice(marketRes.data.data[marketRes.data.data.length - 1].Close);

            const predictionRes = await axios.get(`/api/predict/${symbol}`);
            setPrediction(predictionRes.data);
        } catch (error) {
            console.error("Error fetching data", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, [symbol]);

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            setSymbol(searchQuery.toUpperCase());
        }
    };

    return (
        <div className="p-8 space-y-6 max-w-7xl mx-auto">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold text-white">Market Dashboard</h1>
                <form onSubmit={handleSearch} className="flex gap-2">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search symbol..."
                            className="bg-gray-800 border border-gray-700 text-white pl-10 pr-4 py-2 rounded-lg focus:outline-none focus:border-blue-500 w-64"
                        />
                    </div>
                    <button type="submit" className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                        Search
                    </button>
                </form>

            </div>

            <div className="flex gap-2 overflow-x-auto pb-2">
                {['AAPL', 'GOOGL', 'MSFT', 'AMZN', 'TSLA', 'NFLX', 'META', 'NVDA', 'BRK-B', 'V'].map((stock) => (
                    <button
                        key={stock}
                        onClick={() => {
                            setSymbol(stock);
                            setSearchQuery(stock);
                        }}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${symbol === stock
                                ? 'bg-blue-600 text-white'
                                : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'
                            }`}
                    >
                        {stock}
                    </button>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                    <StockChart data={chartData} symbol={symbol} />

                    {prediction && (
                        <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
                            <h3 className="text-lg font-semibold text-white mb-4">AI Prediction using Linear Regression</h3>
                            <div className="grid grid-cols-3 gap-4">
                                <div className="bg-gray-900 p-4 rounded-lg">
                                    <div className="text-gray-400 text-sm mb-1">Predicted Next Close</div>
                                    <div className="text-2xl font-bold text-green-400">${prediction.predicted_price?.toFixed(2)}</div>
                                </div>
                                <div className="bg-gray-900 p-4 rounded-lg">
                                    <div className="text-gray-400 text-sm mb-1">Model Accuracy</div>
                                    <div className="text-lg font-semibold text-blue-400">{(prediction.model_accuracy * 100).toFixed(1)}%</div>
                                </div>
                                <div className="bg-gray-900 p-4 rounded-lg">
                                    <div className="text-gray-400 text-sm mb-1">Current Price</div>
                                    <div className="text-lg font-semibold text-white">${currentPrice?.toFixed(2)}</div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                <div className="lg:col-span-1">
                    <TradeForm
                        symbol={symbol}
                        currentPrice={currentPrice}
                        onTradeComplete={() => window.location.reload()} // Simple reload to update wallet
                    />
                </div>
            </div>
        </div >
    );
};

export default Dashboard;
