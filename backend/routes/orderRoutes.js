const express = require('express');
const router = express.Router();
const { getOrders, getOrder, createOrder, updateOrderStatus } = require('../controllers/orderController');
const auth = require('../middleware/auth');

// @route   GET /api/orders
// @desc    Get user's orders
// @access  Private
router.get('/', auth, getOrders);

// @route   GET /api/orders/:id
// @desc    Get single order
// @access  Private
router.get('/:id', auth, getOrder);

// @route   POST /api/orders
// @desc    Create order
// @access  Private
router.post('/', auth, createOrder);

// @route   PUT /api/orders/:id
// @desc    Update order status
// @access  Private (Admin)
router.put('/:id', auth, updateOrderStatus);

module.exports = router;
