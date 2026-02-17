const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
    title: String,
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    assignedTo: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    doneBy: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    isDone: { type: Boolean, default: false },
    doneAt: Date,
    createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Task', taskSchema);
