const express = require('express');
const bcrypt = require('bcryptjs');
const User = require('../models/User');

const router = express.Router();

router.get('/register', (req, res) => {
    res.render('register');
});

router.post('/register', async (req, res) => {
    const { username, password, fullName } = req.body;

    const exist = await User.findOne({ username });
    if (exist) return res.send('Username exists');

    const hashed = await bcrypt.hash(password, 10);

    await User.create({
        username,
        password: hashed,
        fullName,
    });

    res.redirect('/login');
});

router.get('/login', (req, res) => {
    res.render('login');
});

router.post('/login', async (req, res) => {
    const { username, password } = req.body;

    const user = await User.findOne({ username });
    if (!user) return res.send('User not found');

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.send('Wrong password');

    req.session.user = user;
    res.redirect('/');
});

module.exports = router;
