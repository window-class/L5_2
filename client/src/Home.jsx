import React from "react";
import { Link, useNavigate } from "react-router-dom";
import Icon from './assets/Icon.png';
import { useAuth } from "./App";

function Home() {

const { logoutUser, user } = useAuth();
const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser();
    navigate("/login");
  };

    return (
        <div className="min-h-screen flex flex-col bg-gray-100">
         
            <header className="fixed top-0 left-0 w-full z-50 bg-blue-600/90 backdrop-blur-md shadow-md text-white p-4">
                <nav className="max-w-7xl mx-auto flex justify-between items-center">
                    <div className="flex flex-wrap items-center gap-4 md:gap-6 font-semibold">
                        <Link to="/get-vehicle" className="flex items-center gap-1 hover:text-blue-200 transition-colors"><span>🚗</span> Vehicles</Link>
                        <Link to="/get-customer" className="flex items-center gap-1 hover:text-blue-200 transition-colors"><span>👥</span> Customers</Link>
                        <Link to="/get-reservation" className="flex items-center gap-1 hover:text-blue-200 transition-colors"><span>📅</span> Reservations</Link>
                        <Link to="/report" className="flex items-center gap-1 hover:text-blue-200 transition-colors"><span>📊</span> Report</Link>
                    </div>
                    <Link className="bg-red-500 px-4 py-1 ml-4 rounded hover:bg-red-700 transition">
                    <button onClick={handleLogout} className="cursor-pointer" title="Logout">Logout</button>
                    </Link>
                </nav>
            </header>
            <main className="flex-grow pt-24 pb-12 px-6 max-w-7xl mx-auto w-full">
                <h1 className="font-extrabold text-center text-gray-800 text-4xl mb-12 tracking-tight">
                HELLO {user ? user.Username : 'Guest'}! WELCOME TO THE VEHICLE RENTAL & RESERVATION SYSTEM
                </h1>
                <div className="rounded-3xl overflow-hidden shadow-2xl bg-gray-100 p-8">   
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                        <Link to="/get-vehicle" className="group">
                            <div className="flex flex-col justify-center items-center h-48 bg-blue-500/80 hover:bg-blue-600 text-white font-bold text-xl rounded-2xl shadow-lg transform transition hover:-translate-y-2 p-4">
                                <span className="text-5xl mb-2">🚗</span>
                                <span className="text-center">Vehicle Management</span>
                                <span className="text-sm font-normal mt-2 opacity-80 group-hover:opacity-100">View & Edit</span>
                            </div>
                        </Link>

                        <Link to="/get-customer" className="group">
                            <div className="flex flex-col justify-center items-center h-48 bg-pink-500/80 hover:bg-pink-600 text-white font-bold text-xl rounded-2xl shadow-lg transform transition hover:-translate-y-2 p-4">
                                <span className="text-5xl mb-2">👥</span>
                                <span className="text-center">Customer Portal</span>
                                <span className="text-sm font-normal mt-2 opacity-80 group-hover:opacity-100">Records</span>
                            </div>
                        </Link>

                        <Link to="/get-reservation" className="group">
                            <div className="flex flex-col justify-center items-center h-48 bg-purple-500/80 hover:bg-purple-600 text-white font-bold text-xl rounded-2xl shadow-lg transform transition hover:-translate-y-2 p-4">
                                <span className="text-5xl mb-2">📅</span>
                                <span className="text-center">Reservations</span>
                                <span className="text-sm font-normal mt-2 opacity-80 group-hover:opacity-100">Rental Status</span>
                            </div>
                        </Link>

                        <Link to="/report" className="group">
                            <div className="flex flex-col justify-center items-center h-48 bg-orange-500/80 hover:bg-orange-600 text-white font-bold text-xl rounded-2xl shadow-lg transform transition hover:-translate-y-2 p-4">
                                <span className="text-5xl mb-2">📊</span>
                                <span className="text-center">Reports</span>
                                <span className="text-sm font-normal mt-2 opacity-80 group-hover:opacity-100">View All Data</span>
                            </div>
                        </Link>

                        <div className="flex flex-col justify-center items-center h-48 bg-slate-500/80 text-white font-bold text-xl rounded-2xl shadow-lg cursor-default p-4">
                            <span className="text-5xl mb-2">🔗</span>
                            <span className="text-center">Quick Links</span>
                        </div>

                        <div className="flex flex-col justify-center items-center h-48 bg-green-500/80 text-white font-bold text-xl rounded-2xl shadow-lg cursor-default p-4">
                            <span className="text-5xl mb-2">©</span>
                            <span className="text-center">2026 VRS</span>
                        </div>

                    </div>
                </div>
            </main>
            <footer className="w-full bg-gray-900 text-gray-400 py-6 border-t border-gray-800">
                <div className="text-center">
                    <p className="text-sm">&copy; 2026 VRS. All rights reserved.</p>
                    <p className="text-xs mt-1 italic font-light text-gray-500">Managed by Mr/Mrs {user ? user.Username : 'Guest'}</p>
                </div>
            </footer>
        </div>
    );
}

export default Home;