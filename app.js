const express = require('express');
const session = require('express-session');
const bodyParser = require('body-parser');

require('./config/db');

const userRoutes = require('./routes/userRoutes');
const taskRoutes = require('./routes/taskRoutes');

const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(
    session({
        secret: 'secret',
        resave: false,
        saveUninitialized: true,
    })
);

app.set('view engine', 'ejs');

app.use('/', userRoutes);
app.use('/', taskRoutes);

app.listen(3000, () => console.log('Server running on port 3000'));
