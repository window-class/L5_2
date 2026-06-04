import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from 'react-router-dom';

function FinalReport() {
    const [report, setReport] = useState([]);
    const [fromDate, setFromDate] = useState("");
    const [toDate, setToDate] = useState("");
    const [searchTerm, setSearchTerm] = useState("");
    const [reservStatus, setReservStatus] = useState("");

    useEffect(() => {
        axios.get("http://localhost:8080/api/report")
            .then((res) => {
                setReport(res.data);
            })
            .catch((error) => {
                console.error("Error searching for report data:", error);
            });
    }, []);

    const filteredReport = report.filter((item) => {
        const itemDate = new Date(item.ReservDate);
        const from = fromDate ? new Date(fromDate) : null;
        const to = toDate ? new Date(toDate) : null;

        if (from && itemDate < from) return false;
        if (to && itemDate > to) return false;

        if (reservStatus && item.ReservStatus !== reservStatus) return false;

        if (searchTerm) {
            const search = searchTerm.toLowerCase();
            return (
                (item.CustomerFullName?.toLowerCase() || "").includes(search) ||
                (item.CustomerNationalId?.toLowerCase() || "").includes(search) ||
                (item.VehiclePlateNumber?.toLowerCase() || "").includes(search)
            );
        }

        return true;
    });

    const printHandle = () => {
        const printContent = document.getElementById('print');
        const WinPrint = window.open('', '', 'width=900, height=650');
        WinPrint.document.write(`
            <html>
                <head>
                    <title>Print Report</title>
                    <style>
                        table { width: 100%; border-collapse: collapse; }
                        th, td { border: 1px solid black; padding: 8px; text-align: left; }
                        th { background-color: #f2f2f2; }
                    </style>
                </head>
                <body>${printContent.innerHTML}</body>
            </html>
        `);
        WinPrint.document.close();
        WinPrint.focus();
        WinPrint.print();
        WinPrint.close();
    }

    return (
        <div className="min-h-screen bg-slate-100 pb-10">
            <nav className="w-full p-4 bg-indigo-900 shadow-lg flex justify-between items-center px-8 text-sm">
                <h1 className="text-xl font-bold text-white tracking-widest">VRS REPORTS</h1>
                <div className="space-x-6">
                    <Link to="/" className="text-indigo-100 hover:text-white transition">Home</Link>
                    <Link to="/get-vehicle" className="text-indigo-100 hover:text-white transition">Vehicles</Link>
                    <Link to="/get-customer" className="text-indigo-100 hover:text-white transition">Customers</Link>
                    <Link to="/get-reservation" className="text-indigo-100 hover:text-white transition">Reservations</Link>
                </div>
            </nav>

            <div className="max-w-7xl mx-auto px-4">
                <div className="mt-8 p-6 bg-white rounded-2xl shadow-sm border border-slate-200 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
                    <div className="flex flex-col gap-2">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Search Records</label>
                        <input
                            type="text"
                            placeholder="Name, ID or Plate..."
                            className="border border-slate-200 bg-slate-50 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-400 outline-none text-sm"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="flex flex-col gap-2">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Reserv. Status</label>
                        <select
                            className="border border-slate-200 bg-slate-50 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-400 outline-none text-sm"
                            value={reservStatus}
                            onChange={(e) => setReservStatus(e.target.value)}
                        >
                            <option value="">All Statuses</option>
                            <option value="Pending">Pending</option>
                            <option value="Confirmed">Confirmed</option>
                            <option value="Cancelled">Cancelled</option>
                        </select>
                    </div>
                    <div className="flex flex-col gap-2">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">From:</label>
                        <input
                            type="date"
                            className="border border-slate-200 bg-slate-50 rounded-lg p-2 focus:ring-2 focus:ring-indigo-400 outline-none text-sm"
                            value={fromDate}
                            onChange={(e) => setFromDate(e.target.value)}
                        />
                    </div>
                    <div className="flex flex-col gap-2">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">To:</label>
                        <input
                            type="date"
                            className="border border-slate-200 bg-slate-50 rounded-lg p-2 focus:ring-2 focus:ring-indigo-400 outline-none text-sm"
                            value={toDate}
                            onChange={(e) => setToDate(e.target.value)}
                        />
                    </div>
                    <button
                        onClick={() => {setFromDate(""); setToDate(""); setSearchTerm(""); setReservStatus("");}}
                        className="bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs font-bold py-3 px-4 rounded-lg transition-colors uppercase tracking-widest"
                    >
                        Clear Filters
                    </button>
                </div>

                <div id="print" className="mt-8 bg-white shadow-xl rounded-2xl overflow-hidden border border-slate-200">
                    <table className="w-full text-sm lg:text-base">
                        <thead>
                            <tr className="bg-indigo-600 text-white text-center">
                                <th className="p-4 text-2xl" colSpan={17}>Vehicle Rental & Reservation Subsystem Report</th>
                            </tr>
                            <tr className="bg-indigo-500 text-white text-[11px] uppercase tracking-tighter">
                                <th className="p-2 border">No</th>
                                <th className="p-2 border text-left">Customer</th>
                                <th className="p-2 border">National ID</th>
                                <th className="p-2 border">Phone</th>
                                <th className="p-2 border">Plate</th>
                                <th className="p-2 border">Brand</th>
                                <th className="p-2 border">Model</th>
                                <th className="p-2 border">Year</th>
                                <th className="p-2 border">Type</th>
                                <th className="p-2 border">Reserv. Date</th>
                                <th className="p-2 border">Start</th>
                                <th className="p-2 border">End</th>
                                <th className="p-2 border">Reserv. Status</th>
                                <th className="p-2 border">Rental Date</th>
                                <th className="p-2 border">Return Date</th>
                                <th className="p-2 border">Fee</th>
                                <th className="p-2">Status</th>
                            </tr>
                        </thead>
                        <tbody className="text-[11px]">
                            {filteredReport.length > 0 ? (
                                filteredReport.map((item, index) => (
                                    <tr key={index} className="border-b border-slate-100 hover:bg-indigo-50 transition-colors">
                                        <td className="p-2 border text-center font-bold text-slate-400">{index + 1}</td>
                                        <td className="p-2 border font-semibold text-slate-800">{item.CustomerFullName}</td>
                                        <td className="p-2 border text-center">{item.CustomerNationalId}</td>
                                        <td className="p-2 border text-center">{item.CustomerPhone}</td>
                                        <td className="p-2 border text-center font-bold text-indigo-700">{item.VehiclePlateNumber}</td>
                                        <td className="p-2 border">{item.VehicleBrand}</td>
                                        <td className="p-2 border">{item.VehicleModel}</td>
                                        <td className="p-2 border text-center">{item.Year}</td>
                                        <td className="p-2 border text-center">{item.VehicleType}</td>
                                        <td className="p-2 border text-center">{new Date(item.ReservDate).toLocaleDateString()}</td>
                                        <td className="p-2 border text-center">{new Date(item.StartDate).toLocaleDateString()}</td>
                                        <td className="p-2 border text-center">{new Date(item.EndDate).toLocaleDateString()}</td>
                                        <td className="p-2 border text-center">
                                            <span className={`px-2 py-0.5 rounded-full ${
                                                item.ReservStatus === 'Confirmed' ? 'bg-emerald-100 text-emerald-700' : 
                                                item.ReservStatus === 'Pending' ? 'bg-amber-100 text-amber-700' : 
                                                'bg-rose-100 text-rose-700'
                                            }`}>
                                                {item.ReservStatus}
                                            </span>
                                        </td>
                                        <td className="p-2 border text-center">{item.RentalDate ? new Date(item.RentalDate).toLocaleDateString() : '-'}</td>
                                        <td className="p-2 border text-center">{item.ReturnDate ? new Date(item.ReturnDate).toLocaleDateString() : '-'}</td>
                                        <td className="p-2 border text-right font-bold">${item.RentalFee}</td>
                                        <td className="p-2 border text-center text-slate-500">{item.RentalStatus}</td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={17} className="p-10 text-center text-gray-400 italic">No data found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                <div className="mt-8 flex justify-center">
                    <button
                        className="flex items-center gap-2 text-white px-8 py-3 font-bold bg-indigo-700 hover:bg-indigo-800 transition-all rounded-full shadow-lg"
                        onClick={printHandle}
                    >
                        <span>🖨️</span> Print Full Report
                    </button>
                </div>
            </div>
        </div>
    )
}

export default FinalReport;