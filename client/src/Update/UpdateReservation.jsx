import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate, Link } from 'react-router-dom';

const UpdateReservation = () => {
    const { id } = useParams();
    const [reservation, setReservation] = useState({});
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [customers, setCustomers] = useState([]);
    const [vehicles, setVehicles] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [resResult, custRes, vehRes] = await Promise.all([
                    axios.get(`http://localhost:8080/api/reservation/${id}`),
                    axios.get('http://localhost:8080/api/customers'),
                    axios.get('http://localhost:8080/api/vehicles')
                ]);
                setReservation(resResult.data);
                setCustomers(custRes.data);
                setVehicles(vehRes.data);
                setLoading(false);
            } catch (err) {
                console.error("Error fetching data:", err);
                setLoading(false);
            }
        };
        fetchData();
    }, [id]);

    const handleChange = (e) => {
        setReservation({ ...reservation, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
            await axios.put(`http://localhost:8080/api/reservation/${id}`, reservation);
            alert("Reservation Updated Successfully");
            navigate('/get-reservation');
        } catch (error) {
            console.error(error);
            alert("Error updating reservation");
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-purple-100 flex items-center justify-center"><p className="text-lg text-gray-600">Loading...</p></div>;
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-purple-100">
            <nav className="sticky top-0 z-50 bg-white border-b border-purple-200 shadow-md">
                <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
                    <h1 className="text-2xl font-bold text-purple-600">📅 Edit Reservation</h1>
                    <div className="flex gap-3">
                        <Link to="/" className="flex items-center gap-2 bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg font-semibold transition-all duration-200 shadow-md hover:shadow-lg">
                            🏠 Home
                        </Link>
                        <Link to="/get-reservation" className="flex items-center gap-2 bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-lg font-semibold transition-all duration-200 shadow-md hover:shadow-lg">
                            📋 Back
                        </Link>
                    </div>
                </div>
            </nav>

            <div className="max-w-4xl mx-auto py-12 px-4">
                <div className="bg-white rounded-2xl shadow-2xl p-8 border-t-4 border-purple-600">
                    <h2 className="text-3xl font-bold text-gray-800 mb-8">Update Reservation</h2>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="form-group">
                                <label htmlFor="ReservationId" className="block text-sm font-semibold text-gray-700 mb-2">Reservation ID (Read-only)</label>
                                <input value={reservation.ReservationId || ''} disabled className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg bg-gray-100 text-gray-600 cursor-not-allowed" />
                            </div>
                            <div className="form-group">
                                <label className="block text-sm font-semibold text-gray-700 mb-2">National ID *</label>
                                <select name="NationalId" value={reservation.NationalId || ''} onChange={handleChange} className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all">
                                    <option value="">Select Customer</option>
                                    {customers.map(c => (
                                        <option key={c._id} value={c._id}>{c.FullName} ({c.NationalId})</option>
                                    ))}
                                </select>
                            </div>
                            <div className="form-group">
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Plate Number *</label>
                                <select name="PlateNumber" value={reservation.PlateNumber || ''} onChange={handleChange} className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all">
                                    <option value="">Select Vehicle</option>
                                    {vehicles.map(v => (
                                        <option key={v._id} value={v._id}>{v.PlateNumber} - {v.Brand} {v.Model}</option>
                                    ))}
                                </select>
                            </div>
                            <div className="form-group">
                                <label htmlFor="StartDate" className="block text-sm font-semibold text-gray-700 mb-2">Start Date *</label>
                                <input name="StartDate" type="date" value={reservation.StartDate ? reservation.StartDate.split('T')[0] : ''} onChange={handleChange} className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all" />
                            </div>
                            <div className="form-group">
                                <label htmlFor="EndDate" className="block text-sm font-semibold text-gray-700 mb-2">End Date *</label>
                                <input name="EndDate" type="date" value={reservation.EndDate ? reservation.EndDate.split('T')[0] : ''} onChange={handleChange} className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all" />
                            </div>
                            <div className="form-group">
                                <label htmlFor="ReservStatus" className="block text-sm font-semibold text-gray-700 mb-2">Reservation Status *</label>
                                <select name="ReservStatus" value={reservation.ReservStatus || ''} onChange={handleChange} className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all">
                                    <option value="Pending">Pending</option>
                                    <option value="Confirmed">Confirmed</option>
                                    <option value="Cancelled">Cancelled</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label htmlFor="RentalFee" className="block text-sm font-semibold text-gray-700 mb-2">Rental Fee *</label>
                                <input name="RentalFee" type="number" value={reservation.RentalFee || ''} onChange={handleChange} className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all" />
                            </div>
                            <div className="form-group">
                                <label htmlFor="RentalDate" className="block text-sm font-semibold text-gray-700 mb-2">Rental Date</label>
                                <input name="RentalDate" type="date" value={reservation.RentalDate ? reservation.RentalDate.split('T')[0] : ''} onChange={handleChange} className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all" />
                            </div>
                            <div className="form-group">
                                <label htmlFor="ReturnDate" className="block text-sm font-semibold text-gray-700 mb-2">Return Date</label>
                                <input name="ReturnDate" type="date" value={reservation.ReturnDate ? reservation.ReturnDate.split('T')[0] : ''} onChange={handleChange} className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all" />
                            </div>
                            <div className="form-group md:col-span-3">
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Rental Status *</label>
                                <select name="RentalStatus" value={reservation.RentalStatus || ''} onChange={handleChange} className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all">
                                    <option value="Not Started">Not Started</option>
                                    <option value="Active">Active</option>
                                    <option value="Completed">Completed</option>
                                </select>
                            </div>
                        </div>

                        <div className="flex gap-4 pt-6">
                            <button type="submit" disabled={saving} className="flex-1 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-3 px-6 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed">
                                {saving ? 'Saving...' : '✓ Update Reservation'}
                            </button>
                            <Link to="/get-reservation" className="flex-1 bg-gradient-to-r from-gray-500 to-gray-600 hover:from-gray-600 hover:to-gray-700 text-white font-bold py-3 px-6 rounded-lg text-center transition-all duration-200 shadow-md hover:shadow-lg">
                                ✕ Cancel
                            </Link>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default UpdateReservation;
