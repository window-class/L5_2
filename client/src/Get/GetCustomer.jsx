import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const GetCustomer = () => {
    const [customers, setCustomers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCustomers = async () => {
            try {
                const res = await axios.get('http://localhost:8080/api/customers');
                setCustomers(res.data);
            } catch (error) {
                console.error('Error fetching customers:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchCustomers();
    }, []);

    const deleteCustomer = async (id) => {
        if (window.confirm("Are you sure you want to delete this customer?")) {
            try {
                await axios.delete(`http://localhost:8080/api/customer/${id}`);
                setCustomers(customers.filter(c => c._id !== id));
                alert("Customer deleted successfully");
            } catch (error) {
                alert("Error deleting customer", error);
            }
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-pink-100">
            <nav className="sticky top-0 z-50 bg-white border-b border-pink-200 shadow-md">
                <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
                    <h1 className="text-2xl font-bold text-pink-600">👥 Customer List</h1>
                    <div className="flex gap-3">
                        <Link to="/" className="flex items-center gap-2 bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg font-semibold transition-all duration-200 shadow-md hover:shadow-lg">
                            🏠 Home
                        </Link>
                        <Link to="/add-customer" className="flex items-center gap-2 bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white px-4 py-2 rounded-lg font-semibold transition-all duration-200 shadow-md hover:shadow-lg">
                            ➕ Add Customer
                        </Link>
                    </div>
                </div>
            </nav>

            <div className="max-w-7xl mx-auto py-8 px-4">
                {loading ? (
                    <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
                        <p className="text-lg text-gray-600">Loading customers...</p>
                    </div>
                ) : (
                    <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
                        <div className="bg-gradient-to-r from-pink-600 to-pink-700 px-8 py-6">
                            <h2 className="text-xl md:text-2xl font-bold text-white">Total Customers: {customers.length}</h2>
                        </div>
                        
                        {customers.length === 0 ? (
                            <div className="p-12 text-center">
                                <p className="text-lg text-gray-500">No customers found. <Link to="/add-customer" className="text-pink-600 hover:underline font-semibold">Add one now</Link></p>
                            </div>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead className="whitespace-nowrap">
                                        <tr className="bg-gray-100 border-b-2 border-gray-200">
                                            <th className="px-4 py-3 text-left text-xs sm:text-sm font-bold text-gray-700">National ID</th>
                                            <th className="px-4 py-3 text-left text-xs sm:text-sm font-bold text-gray-700">Full Name</th>
                                            <th className="px-4 py-3 text-left text-xs sm:text-sm font-bold text-gray-700">Email</th>
                                            <th className="px-4 py-3 text-left text-xs sm:text-sm font-bold text-gray-700">Phone</th>
                                            <th className="px-4 py-3 text-left text-xs sm:text-sm font-bold text-gray-700">Address</th>
                                            <th className="px-4 py-3 text-center text-xs sm:text-sm font-bold text-gray-700">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {customers.map((c, idx) => (
                                            <tr key={c._id} className={`border-b border-gray-200 hover:bg-pink-50 transition-colors ${idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                                                <td className="px-4 py-3 text-xs sm:text-sm font-semibold text-gray-800">{c.NationalId}</td>
                                                <td className="px-4 py-3 text-xs sm:text-sm text-gray-700">{c.FullName}</td>
                                                <td className="px-4 py-3 text-xs sm:text-sm text-gray-700">{c.Email}</td>
                                                <td className="px-4 py-3 text-xs sm:text-sm text-gray-700">{c.Phone}</td>
                                                <td className="px-4 py-3 text-xs sm:text-sm text-gray-700">{c.Address}</td>
                                                <td className="px-4 py-3 text-center space-x-1 sm:space-x-2 whitespace-nowrap">
                                                    <Link to={`/update-customer/${c._id}`} className="inline-block bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-xs font-bold transition-all">
                                                        ✎ Edit
                                                    </Link>
                                                    <button onClick={() => deleteCustomer(c._id)} className="inline-block bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-xs font-bold transition-all">
                                                        🗑 Delete
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};
export default GetCustomer;
