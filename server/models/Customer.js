import mongoose from "mongoose";

const customerSchema = new mongoose.Schema({
    NationalId: { type: String, required: true, unique: true },
    FullName: { type: String, required: true },
    Email: { type: String, required: true },
    Address: { type: String, required: true },
    Phone: { type: String, required: true }
});

export default mongoose.model("Customer", customerSchema);