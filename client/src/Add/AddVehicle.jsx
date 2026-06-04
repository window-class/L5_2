import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';

const AddVehicle = () => {
    const [vehicle, setVehicle] = useState({
        PlateNumber: '', Brand: '', Model: '', Year: '', 
        VehicleType: '', PurchasePrice: '', Status: 'Available'
    });
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setVehicle({ ...vehicle, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await axios.post('http://localhost:8080/api/vehicle', vehicle);
            alert("Vehicle Added Successfully");
            navigate('/get-vehicle');
        } catch (error) {
            console.error(error);
            alert("Error adding vehicle");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100">
            <nav className="sticky top-0 z-50 bg-white border-b border-blue-200 shadow-md">
                <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
                    <h1 className="text-2xl font-bold text-blue-600">🚗 VRS System</h1>
                    <Link to="/" className="flex items-center gap-2 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-4 py-2 rounded-lg font-semibold transition-all duration-200 shadow-md hover:shadow-lg">
                        ← Back to Home
                    </Link>
                </div>
            </nav>

            <div className="max-w-2xl mx-auto py-12 px-4">
                <div className="bg-white rounded-2xl shadow-2xl p-8 border-t-4 border-blue-600">
                    <div className="mb-8">
                        <h2 className="text-3xl font-bold text-gray-800 mb-2">Add New Vehicle</h2>
                        <p className="text-gray-600">Register a new vehicle to your fleet</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="form-group">
                                <label htmlFor="PlateNumber" className="block text-sm font-semibold text-gray-700 mb-2">Plate Number *</label>
                                <input 
                                    name="PlateNumber" 
                                    placeholder="e.g., KGN-123" 
                                    onChange={handleChange} 
                                    required 
                                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all" 
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="Brand" className="block text-sm font-semibold text-gray-700 mb-2">Brand *</label>
                                <input 
                                    name="Brand" 
                                    placeholder="e.g., Toyota" 
                                    onChange={handleChange} 
                                    required 
                                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all" 
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="Model" className="block text-sm font-semibold text-gray-700 mb-2">Model *</label>
                                <input 
                                    name="Model" 
                                    placeholder="e.g., Camry" 
                                    onChange={handleChange} 
                                    required 
                                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all" 
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="Year" className="block text-sm font-semibold text-gray-700 mb-2">Year *</label>
                                <input 
                                    name="Year" 
                                    type="number" 
                                    placeholder="2024" 
                                    onChange={handleChange} 
                                    required 
                                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all" 
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="VehicleType" className="block text-sm font-semibold text-gray-700 mb-2">Vehicle Type *</label>
                                <input 
                                    name="VehicleType" 
                                    placeholder="e.g., SUV" 
                                    onChange={handleChange} 
                                    required 
                                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all" 
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="PurchasePrice" className="block text-sm font-semibold text-gray-700 mb-2">Purchase Price *</label>
                                <input 
                                    name="PurchasePrice" 
                                    type="number" 
                                    placeholder="0.00" 
                                    onChange={handleChange} 
                                    required 
                                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all" 
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label htmlFor="Status" className="block text-sm font-semibold text-gray-700 mb-2">Status *</label>
                            <select 
                                name="Status" 
                                onChange={handleChange} 
                                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                            >
                                <option value="Available">Available</option>
                                <option value="Reserved">Reserved</option>
                                <option value="Rented">Rented</option>
                                <option value="Maintenance">Maintenance</option>
                            </select>
                        </div>

                        <div className="flex gap-4 pt-6">
                            <button 
                                type="submit" 
                                disabled={loading}
                                className="flex-1 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-3 px-6 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {loading ? 'Adding...' : '✓ Register Vehicle'}
                            </button>
                            <Link 
                                to="/get-vehicle" 
                                className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-bold py-3 px-6 rounded-lg text-center transition-all duration-200 shadow-md hover:shadow-lg"
                            >
                                📋 View List
                            </Link>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default AddVehicle;