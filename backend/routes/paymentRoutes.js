const express = require('express');
const router = express.Router();
const { createPaymentIntent, confirmPayment } = require('../controllers/paymentController');
const auth = require('../middleware/auth');

// @route   POST /api/payment/create-payment-intent
// @desc    Create payment intent
// @access  Private
router.post('/create-payment-intent', auth, createPaymentIntent);

// @route   POST /api/payment/confirm-payment
// @desc    Confirm payment
// @access  Private
router.post('/confirm-payment', auth, confirmPayment);

module.exports = router;
