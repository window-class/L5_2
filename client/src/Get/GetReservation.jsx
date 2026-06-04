import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const GetReservation = () => {
    const [reservations, setReservations] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchReservations = async () => {
            try {
                const res = await axios.get('http://localhost:8080/api/reservations');
                setReservations(res.data);
            } catch (error) {
                console.error('Error fetching reservations:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchReservations();
    }, []);

    const deleteReservation = async (id) => {
        if (window.confirm("Are you sure you want to delete this reservation?")) {
            try {
                await axios.delete(`http://localhost:8080/api/reservation/${id}`);
                setReservations(reservations.filter(r => r._id !== id));
                alert("Reservation deleted successfully");
            } catch (error) {
                alert("Error deleting reservation", error);
            }
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-purple-100">
            <nav className="sticky top-0 z-50 bg-white border-b border-purple-200 shadow-md">
                <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
                    <h1 className="text-2xl font-bold text-purple-600">📅 Reservations</h1>
                    <div className="flex gap-3">
                        <Link to="/" className="flex items-center gap-2 bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg font-semibold transition-all duration-200 shadow-md hover:shadow-lg">
                            🏠 Home
                        </Link>
                        <Link to="/add-reservation" className="flex items-center gap-2 bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white px-4 py-2 rounded-lg font-semibold transition-all duration-200 shadow-md hover:shadow-lg">
                            ➕ Add Reservation
                        </Link>
                    </div>
                </div>
            </nav>

            <div className="max-w-7xl mx-auto py-8 px-4">
                {loading ? (
                    <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
                        <p className="text-lg text-gray-600">Loading reservations...</p>
                    </div>
                ) : (
                    <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
                        <div className="bg-gradient-to-r from-purple-600 to-purple-700 px-8 py-6">
                            <h2 className="text-2xl font-bold text-white">Total Reservations: {reservations.length}</h2>
                        </div>
                        
                        {reservations.length === 0 ? (
                            <div className="p-12 text-center">
                                <p className="text-lg text-gray-500">No reservations found. <Link to="/add-reservation" className="text-purple-600 hover:underline font-semibold">Create one now</Link></p>
                            </div>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead>
                                        <tr className="bg-gray-100 border-b-2 border-gray-200">
                                            <th className="px-6 py-4 text-left text-sm font-bold text-gray-700">ID</th>
                                            <th className="px-6 py-4 text-left text-sm font-bold text-gray-700">Customer ID</th>
                                            <th className="px-6 py-4 text-left text-sm font-bold text-gray-700">Plate</th>
                                            <th className="px-6 py-4 text-left text-sm font-bold text-gray-700">Start Date</th>
                                            <th className="px-6 py-4 text-left text-sm font-bold text-gray-700">End Date</th>
                                            <th className="px-6 py-4 text-left text-sm font-bold text-gray-700">Status</th>
                                            <th className="px-6 py-4 text-left text-sm font-bold text-gray-700">Fee</th>
                                            <th className="px-6 py-4 text-center text-sm font-bold text-gray-700">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {reservations.map((r, idx) => (
                                            <tr key={r._id} className={`border-b border-gray-200 hover:bg-purple-50 transition-colors ${idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                                                <td className="px-6 py-4 text-sm font-semibold text-gray-800">{r.ReservationId}</td>
                                                <td className="px-6 py-4 text-sm text-gray-700">{r.NationalId ? `${r.NationalId.FullName} (${r.NationalId.NationalId})` : 'N/A'}</td>
                                                <td className="px-6 py-4 text-sm text-gray-700">{r.PlateNumber ? `${r.PlateNumber.PlateNumber} (${r.PlateNumber.Brand} ${r.PlateNumber.Model})` : 'N/A'}</td>
                                                <td className="px-6 py-4 text-sm text-gray-700">{new Date(r.StartDate).toLocaleDateString()}</td>
                                                <td className="px-6 py-4 text-sm text-gray-700">{new Date(r.EndDate).toLocaleDateString()}</td>
                                                <td className="px-6 py-4 text-sm">
                                                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${r.ReservStatus === 'Confirmed' ? 'bg-green-100 text-green-800' : r.ReservStatus === 'Pending' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'}`}>
                                                        {r.ReservStatus}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 text-sm font-semibold text-green-600">${r.RentalFee}</td>
                                                <td className="px-6 py-4 text-center space-x-2">
                                                    <Link to={`/update-reservation/${r._id}`} className="inline-block bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-xs font-bold transition-all">
                                                        ✎ Edit
                                                    </Link>
                                                    <button onClick={() => deleteReservation(r._id)} className="inline-block bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-xs font-bold transition-all">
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
export default GetReservation;
