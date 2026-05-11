require('dotenv').config();
const express = require('express')
const bodyP = require('body-parser')
const app = express()
const mongoose = require('mongoose');
const Item = require('./models/Item');

app.use(bodyP.json());

app.get('/', (req, res) => {
res.send("Working...")
})

mongoose.connect(process.env.MONGO_URI).then(() => {
    console.log("Connected to the DB")
    app.listen(3000,() => {
    console.log("Running on port 3000")
})
}).catch((err) => {
    console.error("Connection failed:", err?.message || err)
})

app.post('/items', async (req, res) => {
    try {
        const newItem = new Item({
            name: req.body.name,
            description: req.body.description,
            price: req.body.price
        });
        const savedItem = await newItem.save();
        res.status(201).json(savedItem); // 201 Created
    } catch (error) {
        res.status(400).json({ message: error.message }); // 400 Bad Request
    }
});

app.get('/items', async (req, res) => {
    try {
        const items = await Item.find();
        res.status(200).json(items); // 200 OK
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.get('/items/:id', async (req, res) => {
    try {
        const item = await Item.findById(req.params.id);
        if (!item) {
            return res.status(404).json({ message: "Item not found" }); // 404 Not Found
        }
        res.status(200).json(item);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.put('/items/:id', async (req, res) => {
    try {
        const updatedItem = await Item.findByIdAndUpdate(
            req.params.id, 
            req.body, 
            { new: true, runValidators: true } 
        );
        if (!updatedItem) {
            return res.status(404).json({ message: "Item not found" });
        }
        res.status(200).json(updatedItem);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

app.delete('/items/:id', async (req, res) => {
    try {
        const deletedItem = await Item.findByIdAndDelete(req.params.id);
        if (!deletedItem) {
            return res.status(404).json({ message: "Item not found" });
        }
        res.status(204).send(); // 204 No Content means success without returning data
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});