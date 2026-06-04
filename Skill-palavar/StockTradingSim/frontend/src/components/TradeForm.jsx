import React, { useState } from 'react';
import axios from 'axios';

const TradeForm = ({ symbol, currentPrice, onTradeComplete }) => {
    const [quantity, setQuantity] = useState(1);
    const [action, setAction] = useState('BUY');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage(null);

        try {
            const response = await axios.post('/api/trade', {
                user_id: 1, // Hardcoded for demo
                symbol: symbol,
                action: action,
                quantity: quantity
            });
            setMessage({ type: 'success', text: response.data.message });
            if (onTradeComplete) onTradeComplete();
        } catch (error) {
            setMessage({
                type: 'error',
                text: error.response?.data?.message || 'Trade failed'
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="rounded-xl bg-gray-800 p-6 shadow-lg border border-gray-700">
            <h3 className="text-xl font-semibold text-white mb-4">Make a Trade</h3>

            <div className="mb-6 flex items-center justify-between text-gray-400">
                <span>Current Price</span>
                <span className="text-2xl font-bold text-white">${currentPrice?.toFixed(2) || '---'}</span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-2">
                    <button
                        type="button"
                        onClick={() => setAction('BUY')}
                        className={`py-2 rounded-lg font-medium transition-colors ${action === 'BUY'
                                ? 'bg-green-600 text-white'
                                : 'bg-gray-700 text-gray-400 hover:bg-gray-600'
                            }`}
                    >
                        Buy
                    </button>
                    <button
                        type="button"
                        onClick={() => setAction('SELL')}
                        className={`py-2 rounded-lg font-medium transition-colors ${action === 'SELL'
                                ? 'bg-red-600 text-white'
                                : 'bg-gray-700 text-gray-400 hover:bg-gray-600'
                            }`}
                    >
                        Sell
                    </button>
                </div>

                <div>
                    <label className="block text-sm text-gray-400 mb-1">Quantity</label>
                    <input
                        type="number"
                        min="1"
                        value={quantity}
                        onChange={(e) => setQuantity(parseInt(e.target.value))}
                        className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500"
                    />
                </div>

                <div className="pt-2 border-t border-gray-700 flex justify-between text-sm">
                    <span className="text-gray-400">Estimated Total</span>
                    <span className="text-white font-medium">
                        ${(currentPrice * quantity || 0).toFixed(2)}
                    </span>
                </div>

                <button
                    type="submit"
                    disabled={loading || !currentPrice}
                    className="w-full bg-blue-600 hover:bg-blue-500 text-white py-3 rounded-lg font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {loading ? 'Processing...' : `${action} ${symbol}`}
                </button>

                {message && (
                    <div className={`mt-4 p-3 rounded-lg text-sm ${message.type === 'success' ? 'bg-green-900/50 text-green-200' : 'bg-red-900/50 text-red-200'
                        }`}>
                        {message.text}
                    </div>
                )}
            </form>
        </div>
    );
};

export default TradeForm;
