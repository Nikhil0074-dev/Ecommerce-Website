const express = require('express');
const router = express.Router();
const { getCart, addToCart, updateCartItem, removeFromCart } = require('../controllers/cartController');
const auth = require('../middleware/auth');

// @route   GET /api/cart
// @desc    Get user's cart
// @access  Private
router.get('/', auth, getCart);

// @route   POST /api/cart
// @desc    Add item to cart
// @access  Private
router.post('/', auth, addToCart);

// @route   PUT /api/cart
// @desc    Update cart item
// @access  Private
router.put('/', auth, updateCartItem);

// @route   DELETE /api/cart
// @desc    Remove item from cart
// @access  Private
router.delete('/', auth, removeFromCart);

module.exports = router;
