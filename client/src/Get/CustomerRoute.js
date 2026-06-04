import express from 'express';
import { insertCustomer, getAllCustomers, getCustomerById, deleteCustomer, updateCustomer } from '../controllers/CustomerCont.js';

const customerRoute = express.Router();

customerRoute.post('/customer', insertCustomer);
customerRoute.get('/customers', getAllCustomers);
customerRoute.get('/customer/:id', getCustomerById);
customerRoute.put('/customer/:id', updateCustomer);
customerRoute.delete('/customer/:id', deleteCustomer);

export default customerRoute;