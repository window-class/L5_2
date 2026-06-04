import Customer from "../models/Customer.js";

export const insertCustomer = async (req, res) => {
    try {
        const newCustomer = new Customer(req.body);
        const { NationalId } = newCustomer;
        const customerExist = await Customer.findOne({ NationalId });
        if (customerExist) {
            return res.status(400).json({ msg: "Customer with this National ID already exists" });
        }
        const savedCustomer = await newCustomer.save();
        res.status(201).json(savedCustomer);
    } catch (error) {
        res.status(500).json({ errMsg: error.message });
    }
}

export const getAllCustomers = async (req, res) => {
    try {
        const list = await Customer.find();
        res.status(200).json(list);
    } catch (error) {
        res.status(500).json({ errMsg: error.message });
    }
}

export const getCustomerById = async (req, res) => {
    try {
        const { id } = req.params;
        const found = await Customer.findById(id);
        if (!found) {
            return res.status(404).json({ msg: "Customer not found" });
        }
        res.status(200).json(found);
    } catch (error) {
        res.status(500).json({ errMsg: error.message });
    }
}

export const deleteCustomer = async (req, res) => {
    try {
        const { id } = req.params;
        const deleted = await Customer.findByIdAndDelete(id);
        if (!deleted) {
            return res.status(404).json({ msg: "Nothing to delete" });
        }
        res.status(200).json({ msg: "Customer deleted successfully" });
    } catch (error) {
        res.status(500).json({ errMsg: error.message });
    }
}

export const updateCustomer = async (req, res) => {
    try {
        const { id } = req.params;
        const updated = await Customer.findByIdAndUpdate(id, req.body, { new: true });
        if (!updated) {
            return res.status(404).json({ msg: "Nothing to update" })
        }
        res.status(201).json(updated);
    } catch (error) {
        res.status(500).json({ errMsg: error.message });
    }
}
