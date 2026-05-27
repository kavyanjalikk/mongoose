const express = require('express');

const mongoose = require('mongoose');

const cors = require('cors');

const User = require('./models/User');

const app = express();


// MIDDLEWARE

app.use(cors());

app.use(express.json());


// MONGODB CONNECTION

mongoose.connect('mongodb://127.0.0.1:27017/crudDB')

.then(() => {

    console.log('MongoDB Connected');

})

.catch((err) => {

    console.log(err);

});


// ================= INSERT USER =================

app.post('/users', async (req, res) => {

    try {

        const user = new User(req.body);

        const savedUser = await user.save();

        res.json(savedUser);

    }

    catch(error) {

        res.status(500).json(error);

    }

});


// ================= FETCH USERS =================

app.get('/users', async (req, res) => {

    try {

        const users = await User.find();

        res.json(users);

    }

    catch(error) {

        res.status(500).json(error);

    }

});


// ================= FETCH SINGLE USER =================

app.get('/users/:id', async (req, res) => {

    try {

        const user = await User.findById(req.params.id);

        res.json(user);

    }

    catch(error) {

        res.status(500).json(error);

    }

});


// ================= UPDATE USER =================

app.put('/users/:id', async (req, res) => {

    try {

        const updatedUser = await User.findByIdAndUpdate(

            req.params.id,

            req.body,

            { new: true }

        );

        res.json(updatedUser);

    }

    catch(error) {

        res.status(500).json(error);

    }

});


// ================= DELETE USER =================

app.delete('/users/:id', async (req, res) => {

    try {

        await User.findByIdAndDelete(req.params.id);

        res.json({

            message: 'User Deleted Successfully'

        });

    }

    catch(error) {

        res.status(500).json(error);

    }

});


// SERVER

app.listen(5000, () => {

    console.log('Server Running On Port 5000');

});