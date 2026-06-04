import Reservation from "../models/Reservation.js";

export const vrsReport = async (req, res) => {
    try {
        const reportData = await Reservation.aggregate([
            {
                $lookup: {
                    from: "customers",
                    localField: "NationalId",
                    foreignField: "_id",
                    as: "customer"
                }
            },
            { $unwind: "$customer" },
            {
                $lookup: {
                    from: "vehicles",
                    localField: "PlateNumber",
                    foreignField: "_id",
                    as: "vehicle"
                }
            },
            { $unwind: "$vehicle" },
            {
                $project: {
                    CustomerFullName: "$customer.FullName",
                    CustomerNationalId: "$customer.NationalId",
                    CustomerPhone: "$customer.Phone",
                    VehiclePlateNumber: "$vehicle.PlateNumber",
                    VehicleBrand: "$vehicle.Brand",
                    VehicleModel: "$vehicle.Model",
                    Year: "$vehicle.Year",
                    VehicleType: "$vehicle.VehicleType",
                    ReservDate: 1,
                    StartDate: 1,
                    EndDate: 1,
                    ReservStatus: 1,
                    RentalDate: 1,
                    ReturnDate: 1,
                    RentalFee: 1,
                    RentalStatus: 1
                }
            }
        ]);
        res.status(200).json(reportData);
    } catch (error) {
        res.status(500).json({ errMsg: error.message });
    }
};