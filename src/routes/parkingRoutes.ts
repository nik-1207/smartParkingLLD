import { Router } from 'express';
import { vehicleCheckIn, vehicleCheckout } from '../controllers/vehicleCheckin.js';


const router = Router();

router.post('/checkin',vehicleCheckIn)

router.post('/checkout', vehicleCheckout);

export default router;
