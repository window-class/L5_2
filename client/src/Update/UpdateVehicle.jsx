import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate, Link } from 'react-router-dom';

const UpdateVehicle = () => {
    const { id } = useParams();
    const [vehicle, setVehicle] = useState({});
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        axios.get(`http://localhost:8080/api/vehicle/${id}`)
            .then(res => {
                setVehicle(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, [id]);

    const handleChange = (e) => {
        setVehicle({ ...vehicle, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
            await axios.put(`http://localhost:8080/api/vehicle/${id}`, vehicle);
            alert("Vehicle Updated Successfully");
            navigate('/get-vehicle');
        } catch (error) {
            console.error(error);
            alert("Error updating vehicle");
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 flex items-center justify-center"><p className="text-lg text-gray-600">Loading...</p></div>;
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100">
            <nav className="sticky top-0 z-50 bg-white border-b border-blue-200 shadow-md">
                <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
                    <h1 className="text-2xl font-bold text-blue-600">🚗 Edit Vehicle</h1>
                    <div className="flex gap-3">
                        <Link to="/" className="flex items-center gap-2 bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg font-semibold transition-all duration-200 shadow-md hover:shadow-lg">
                            🏠 Home
                        </Link>
                        <Link to="/get-vehicle" className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold transition-all duration-200 shadow-md hover:shadow-lg">
                            📋 Back
                        </Link>
                    </div>
                </div>
            </nav>

            <div className="max-w-2xl mx-auto py-12 px-4">
                <div className="bg-white rounded-2xl shadow-2xl p-8 border-t-4 border-blue-600">
                    <h2 className="text-3xl font-bold text-gray-800 mb-8">Update Vehicle Information</h2>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="form-group">
                                <label htmlFor="PlateNumber" className="block text-sm font-semibold text-gray-700 mb-2">Plate Number (Read-only)</label>
                                <input value={vehicle.PlateNumber || ''} disabled className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg bg-gray-100 text-gray-600 cursor-not-allowed" />
                            </div>
                            <div className="form-group">
                                <label htmlFor="Brand" className="block text-sm font-semibold text-gray-700 mb-2">Brand *</label>
                                <input name="Brand" value={vehicle.Brand || ''} onChange={handleChange} className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all" />
                            </div>
                            <div className="form-group">
                                <label htmlFor="Model" className="block text-sm font-semibold text-gray-700 mb-2">Model *</label>
                                <input name="Model" value={vehicle.Model || ''} onChange={handleChange} className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all" />
                            </div>
                            <div className="form-group">
                                <label htmlFor="Year" className="block text-sm font-semibold text-gray-700 mb-2">Year *</label>
                                <input name="Year" type="number" value={vehicle.Year || ''} onChange={handleChange} className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all" />
                            </div>
                            <div className="form-group">
                                <label htmlFor="VehicleType" className="block text-sm font-semibold text-gray-700 mb-2">Vehicle Type *</label>
                                <input name="VehicleType" value={vehicle.VehicleType || ''} onChange={handleChange} className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all" />
                            </div>
                            <div className="form-group">
                                <label htmlFor="PurchasePrice" className="block text-sm font-semibold text-gray-700 mb-2">Purchase Price *</label>
                                <input name="PurchasePrice" type="number" value={vehicle.PurchasePrice || ''} onChange={handleChange} className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all" />
                            </div>
                        </div>

                        <div className="form-group">
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Status *</label>
                            <select name="Status" value={vehicle.Status || ''} onChange={handleChange} className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all">
                                <option value="Available">Available</option>
                                <option value="Reserved">Reserved</option>
                                <option value="Rented">Rented</option>
                                <option value="Maintenance">Maintenance</option>
                            </select>
                        </div>

                        <div className="flex gap-4 pt-6">
                            <button type="submit" disabled={saving} className="flex-1 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-3 px-6 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed">
                                {saving ? 'Saving...' : '✓ Update Vehicle'}
                            </button>
                            <Link to="/get-vehicle" className="flex-1 bg-gradient-to-r from-gray-500 to-gray-600 hover:from-gray-600 hover:to-gray-700 text-white font-bold py-3 px-6 rounded-lg text-center transition-all duration-200 shadow-md hover:shadow-lg">
                                ✕ Cancel
                            </Link>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default UpdateVehicle;