const express = require('express');
const Task = require('../models/Task');
const User = require('../models/User');

const router = express.Router();

router.get('/', async (req, res) => {
    if (!req.session.user) return res.redirect('/login');

    const tasks = await Task.find().populate('assignedTo');

    const total = tasks.length;
    const done = tasks.filter((t) => t.isDone).length;
    const percent = total === 0 ? 0 : Math.round((done / total) * 100);

    res.render('index', { tasks, percent, user: req.session.user });
});

router.post('/add-task', async (req, res) => {
    if (!req.session.user) return res.redirect('/login');

    await Task.create({
        title: req.body.title,
        owner: req.session.user._id,
        assignedTo: [req.session.user._id],
    });

    res.redirect('/');
});

router.get('/delete/:id', async (req, res) => {
    await Task.findByIdAndDelete(req.params.id);
    res.redirect('/');
});

router.get('/complete/:id', async (req, res) => {
    const task = await Task.findById(req.params.id);

    if (!task.doneBy.includes(req.session.user._id)) {
        task.doneBy.push(req.session.user._id);
    }

    if (task.doneBy.length === task.assignedTo.length) {
        task.isDone = true;
        task.doneAt = new Date();
    }

    await task.save();
    res.redirect('/');
});

module.exports = router;
