import express from 'express';
const router = express.Router();
import { bookEvent, getMyBookings, cancelBooking, confirmBooking, sendBookingOTP } from '../controllers/booking.js';
import { protect, admin } from '../middelware/auth.js';

router.post('/send-otp', protect, sendBookingOTP);
router.post('/', protect, bookEvent);
router.put('/:id/confirm', protect, admin, confirmBooking);
router.get('/my', protect, getMyBookings);
router.delete('/:id', protect, cancelBooking);

export default router;