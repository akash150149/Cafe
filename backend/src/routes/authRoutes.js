/**
 * Auth Routes
 * Defines authentication endpoints for admin login.
 */

const express = require('express');
const router = express.Router();
const { login } = require('../controllers/authController');

// POST /api/auth/login — Admin login, returns JWT
router.post('/login', login);

module.exports = router;
