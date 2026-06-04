import express from 'express';

import { vrsReport } from '../controllers/reportCont.js';

const reportRoute = express.Router();

reportRoute.get('/report', vrsReport);

export default reportRoute;

// http://localhost:8080/api/report
