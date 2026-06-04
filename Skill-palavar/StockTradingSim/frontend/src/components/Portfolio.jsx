import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Portfolio = () => {
    const [portfolio, setPortfolio] = useState([]);
    const [balance, setBalance] = useState(0);

    useEffect(() => {
        const fetchPortfolio = async () => {
            try {
                const res = await axios.get('/api/portfolio/1'); // Hardcoded user_id
                setPortfolio(res.data.holdings);
                setBalance(res.data.wallet_balance);
            } catch (error) {
                console.error("Error fetching portfolio", error);
            }
        };
        fetchPortfolio();
    }, []);

    return (
        <div className="p-8 max-w-7xl mx-auto text-white">
            <h1 className="text-3xl font-bold mb-8">My Portfolio</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
                    <div className="text-gray-400 mb-2">Wallet Balance</div>
                    <div className="text-3xl font-bold text-green-400">${balance.toFixed(2)}</div>
                </div>
                <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
                    <div className="text-gray-400 mb-2">Total Asset Value</div>
                    <div className="text-3xl font-bold text-blue-400">
                        ${portfolio.reduce((acc, item) => acc + item.total_value, 0).toFixed(2)}
                    </div>
                </div>
                <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
                    <div className="text-gray-400 mb-2">Total Net Worth</div>
                    <div className="text-3xl font-bold text-white">
                        ${(balance + portfolio.reduce((acc, item) => acc + item.total_value, 0)).toFixed(2)}
                    </div>
                </div>
            </div>

            <div className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-900 border-b border-gray-700">
                        <tr>
                            <th className="p-4 text-gray-400 font-medium">Symbol</th>
                            <th className="p-4 text-gray-400 font-medium">Quantity</th>
                            <th className="p-4 text-gray-400 font-medium">Avg Price</th>
                            <th className="p-4 text-gray-400 font-medium">Current Price</th>
                            <th className="p-4 text-gray-400 font-medium">Total Value</th>
                            <th className="p-4 text-gray-400 font-medium">P/L</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-700">
                        {portfolio.map((item) => (
                            <tr key={item.symbol} className="hover:bg-gray-750">
                                <td className="p-4 font-bold">{item.symbol}</td>
                                <td className="p-4">{item.quantity}</td>
                                <td className="p-4">${item.average_price.toFixed(2)}</td>
                                <td className="p-4">${item.current_price?.toFixed(2)}</td>
                                <td className="p-4">${item.total_value.toFixed(2)}</td>
                                <td className={`p-4 font-medium ${item.pl >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                                    {item.pl >= 0 ? '+' : ''}{item.pl.toFixed(2)}
                                </td>
                            </tr>
                        ))}
                        {portfolio.length === 0 && (
                            <tr>
                                <td colSpan="6" className="p-8 text-center text-gray-500">
                                    No holdings yet. Buy some stocks to get started!
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Portfolio;
