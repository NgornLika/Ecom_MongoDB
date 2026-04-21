const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const router = express.Router();

router.get('/', async (req, res) => {
    try {
        const users = await User.find();
        res.json(users);
    } catch (error) {
        res.status(500).send('Error fetching users');
    }
});
// register
router.post('/register', async (req, res) => {
    try {
        // Check if the email is already registered
        const existingUser = await User.findOne({ email: req.body.email });
        if (existingUser) {
            return res.status(400).send({ message: "Email is already registered" });
        }

        const hashedPassword = await bcrypt.hash(req.body.password, 6);
        const user = new User({ username:req.body.username, email:req.body.email, password: hashedPassword});
        await user.save();
        res.status(201).send({message : 'User registered successfully'});
    } catch (e) {
        res.status(400).send(e);
    }
});

// login 
router.post('/login', async (req, res) => {
    try {
        const user = await User.findOne({ email: req.body.email });
        if (!user || !(await bcrypt.compare(req.body.password, user.password))) {
            return res.status(401).send({ message: 'Invalid credentials' });
        }
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
        res.send({ token });
    } catch (e) {
        console.error(e); // log the error for debugging
        res.status(500).send({ message: 'An error occurred during login' });
    }
});


module.exports = router;