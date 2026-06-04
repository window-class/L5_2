import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';

const AddCustomer = () => {
    const [customer, setCustomer] = useState({
        NationalId: '', FullName: '', Email: '', Address: '', Phone: ''
    });
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setCustomer({ ...customer, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await axios.post('http://localhost:8080/api/customer', customer);
            alert("Customer Added Successfully");
            navigate('/get-customer');
        } catch (error) {
            console.error(error);
            alert("Error adding customer");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-pink-100">
            <nav className="sticky top-0 z-50 bg-white border-b border-pink-200 shadow-md">
                <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
                    <h1 className="text-2xl font-bold text-pink-600">👥 VRS System</h1>
                    <Link to="/" className="flex items-center gap-2 bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white px-4 py-2 rounded-lg font-semibold transition-all duration-200 shadow-md hover:shadow-lg">
                        ← Back to Home
                    </Link>
                </div>
            </nav>

            <div className="max-w-2xl mx-auto py-12 px-4">
                <div className="bg-white rounded-2xl shadow-2xl p-8 border-t-4 border-pink-600">
                    <div className="mb-8">
                        <h2 className="text-3xl font-bold text-gray-800 mb-2">Register New Customer</h2>
                        <p className="text-gray-600">Add a customer to your system</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="form-group">
                                <label htmlFor="NationalId" className="block text-sm font-semibold text-gray-700 mb-2">National ID *</label>
                                <input name="NationalId" placeholder="e.g., 1234567" onChange={handleChange} required className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-200 transition-all" />
                            </div>
                            <div className="form-group">
                                <label htmlFor="FullName" className="block text-sm font-semibold text-gray-700 mb-2">Full Name *</label>
                                <input name="FullName" placeholder="John Doe" onChange={handleChange} required className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-200 transition-all" />
                            </div>
                            <div className="form-group">
                                <label htmlFor="Email" className="block text-sm font-semibold text-gray-700 mb-2">Email *</label>
                                <input name="Email" type="email" placeholder="john@example.com" onChange={handleChange} required className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-200 transition-all" />
                            </div>
                            <div className="form-group">
                                <label htmlFor="Phone" className="block text-sm font-semibold text-gray-700 mb-2">Phone *</label>
                                <input name="Phone" placeholder="+250 712 345 678" onChange={handleChange} required className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-200 transition-all" />
                            </div>
                        </div>

                        <div className="form-group">
                            <label htmlFor="Address" className="block text-sm font-semibold text-gray-700 mb-2">Address *</label>
                            <input name="Address" placeholder="123 Main Street, City" onChange={handleChange} required className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-200 transition-all" />
                        </div>

                        <div className="flex gap-4 pt-6">
                            <button type="submit" disabled={loading} className="flex-1 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-3 px-6 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed">
                                {loading ? 'Adding...' : '✓ Register Customer'}
                            </button>
                            <Link to="/get-customer" className="flex-1 bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white font-bold py-3 px-6 rounded-lg text-center transition-all duration-200 shadow-md hover:shadow-lg">
                                👥 View Customers
                            </Link>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default AddCustomer;
