import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const GetVehicle = () => {
    const [vehicles, setVehicles] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchVehicles = async () => {
            try {
                const res = await axios.get('http://localhost:8080/api/vehicles');
                setVehicles(res.data);
            } catch (error) {
                console.error('Error fetching vehicles:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchVehicles();
    }, []);

    const deleteVehicle = async (id) => {
        if (window.confirm("Are you sure you want to delete this vehicle?")) {
            try {
                await axios.delete(`http://localhost:8080/api/vehicle/${id}`);
                setVehicles(vehicles.filter(v => v._id !== id));
                alert("Vehicle deleted successfully");
            } catch (error) {
                alert("Error deleting vehicle", error);
            }
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100">
            <nav className="sticky top-0 z-50 bg-white border-b border-blue-200 shadow-md">
                <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
                    <h1 className="text-2xl font-bold text-blue-600">🚗 Vehicle Inventory</h1>
                    <div className="flex gap-3">
                        <Link to="/" className="flex items-center gap-2 bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg font-semibold transition-all duration-200 shadow-md hover:shadow-lg">
                            🏠 Home
                        </Link>
                        <Link to="/add-vehicle" className="flex items-center gap-2 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-4 py-2 rounded-lg font-semibold transition-all duration-200 shadow-md hover:shadow-lg">
                            ➕ Add Vehicle
                        </Link>
                    </div>
                </div>
            </nav>

            <div className="max-w-7xl mx-auto py-8 px-4">
                {loading ? (
                    <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
                        <p className="text-lg text-gray-600">Loading vehicles...</p>
                    </div>
                ) : (
                    <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
                        <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-8 py-6">
                            <h2 className="text-xl md:text-2xl font-bold text-white">Total Vehicles: {vehicles.length}</h2>
                        </div>
                        
                        {vehicles.length === 0 ? (
                            <div className="p-12 text-center">
                                <p className="text-lg text-gray-500">No vehicles found. <Link to="/add-vehicle" className="text-blue-600 hover:underline font-semibold">Add one now</Link></p>
                            </div>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead className="whitespace-nowrap">
                                        <tr className="bg-gray-100 border-b-2 border-gray-200">
                                            <th className="px-4 py-3 text-left text-xs sm:text-sm font-bold text-gray-700">Plate #</th>
                                            <th className="px-4 py-3 text-left text-xs sm:text-sm font-bold text-gray-700">Brand</th>
                                            <th className="px-4 py-3 text-left text-xs sm:text-sm font-bold text-gray-700">Model</th>
                                            <th className="px-4 py-3 text-left text-xs sm:text-sm font-bold text-gray-700">Year</th>
                                            <th className="px-4 py-3 text-left text-xs sm:text-sm font-bold text-gray-700">Type</th>
                                            <th className="px-4 py-3 text-left text-xs sm:text-sm font-bold text-gray-700">Price</th>
                                            <th className="px-4 py-3 text-left text-xs sm:text-sm font-bold text-gray-700">Status</th>
                                            <th className="px-4 py-3 text-center text-xs sm:text-sm font-bold text-gray-700">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {vehicles.map((v, idx) => (
                                            <tr key={v._id} className={`border-b border-gray-200 hover:bg-blue-50 transition-colors ${idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                                                <td className="px-4 py-3 text-xs sm:text-sm font-semibold text-gray-800">{v.PlateNumber}</td>
                                                <td className="px-4 py-3 text-xs sm:text-sm text-gray-700">{v.Brand}</td>
                                                <td className="px-4 py-3 text-xs sm:text-sm text-gray-700">{v.Model}</td>
                                                <td className="px-4 py-3 text-xs sm:text-sm text-gray-700">{v.Year}</td>
                                                <td className="px-4 py-3 text-xs sm:text-sm text-gray-700">{v.VehicleType}</td>
                                                <td className="px-4 py-3 text-xs sm:text-sm font-semibold text-green-600">${v.PurchasePrice}</td>
                                                <td className="px-4 py-3 text-xs sm:text-sm">
                                                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${v.Status === 'Available' ? 'bg-green-100 text-green-800' : v.Status === 'Rented' ? 'bg-orange-100 text-orange-800' : v.Status === 'Reserved' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'}`}>
                                                        {v.Status}
                                                    </span>
                                                </td>
                                                <td className="px-4 py-3 text-center space-x-1 sm:space-x-2 whitespace-nowrap">
                                                    <Link to={`/update-vehicle/${v._id}`} className="inline-block bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-xs font-bold transition-all">
                                                        ✎ Edit
                                                    </Link>
                                                    <button onClick={() => deleteVehicle(v._id)} className="inline-block bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-xs font-bold transition-all">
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

export default GetVehicle;