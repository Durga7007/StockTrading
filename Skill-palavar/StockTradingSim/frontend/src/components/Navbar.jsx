import React from 'react';
import { LayoutDashboard, TrendingUp, PieChart, Wallet } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
    const location = useLocation();

    const isActive = (path) => location.pathname === path ? 'bg-gray-700 text-blue-400' : 'text-gray-400 hover:text-white hover:bg-gray-800';

    return (
        <nav className="bg-gray-900 border-r border-gray-800 w-64 min-h-screen p-4 flex flex-col">
            <div className="flex items-center gap-2 mb-8 px-2">
                <TrendingUp className="text-blue-500 w-8 h-8" />
                <h1 className="text-xl font-bold text-white">TradeSim</h1>
            </div>

            <div className="space-y-2">
                <Link to="/" className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive('/')}`}>
                    <LayoutDashboard size={20} />
                    <span>Dashboard</span>
                </Link>
                <Link to="/portfolio" className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive('/portfolio')}`}>
                    <PieChart size={20} />
                    <span>Portfolio</span>
                </Link>
            </div>

            <div className="mt-auto p-4 bg-gray-800 rounded-lg">
                <div className="flex items-center gap-2 text-gray-400 mb-1">
                    <Wallet size={16} />
                    <span className="text-sm">Balance</span>
                </div>
                <div className="text-xl font-bold text-white">$10,000.00</div>
            </div>
        </nav>
    );
};

export default Navbar;
