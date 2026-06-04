import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import axios from 'axios';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import Portfolio from './components/Portfolio';

function App() {
    // Initialize default user on load
    useEffect(() => {
        axios.post('/api/init_user', { username: 'trader1' })
            .then(res => console.log(res.data))
            .catch(err => console.error(err));
    }, []);

    return (
        <Router>
            <div className="flex bg-gray-900 min-h-screen text-gray-100">
                <Navbar />
                <main className="flex-1 overflow-auto">
                    <Routes>
                        <Route path="/" element={<Dashboard />} />
                        <Route path="/portfolio" element={<Portfolio />} />
                    </Routes>
                </main>
            </div>
        </Router>
    );
}

export default App;
