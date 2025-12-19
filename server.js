const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
const multer = require('multer');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('uploads')); // Serve uploaded files

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log("MongoDB connected"))
    .catch(err => console.error("MongoDB connection error: ", err));

// Set up multer for file uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + '-' + file.originalname);
    }
});

const upload = multer({ storage });

// Import the Registration model
const Registration = require('./models/Registration');

// POST endpoint for registration
app.post('/api/registration', upload.fields([
    { name: 'frontID' },
    { name: 'backID' },
    { name: 'bankReceipt' },
    { name: 'digitalSignature' }
]), async (req, res) => {
    try {
        const { fullName, gender, region, city, subCity, education, ID } = req.body;
        const newRegistration = new Registration({
            fullName,
            gender,
            region,
            city,
            subCity,
            education,
            ID,
            frontID: req.files.frontID[0].path,
            backID: req.files.backID[0].path,
            bankReceipt: req.files.bankReceipt[0].path,
            digitalSignature: req.files.digitalSignature[0].path
        });
        await newRegistration.save();
        return res.status(200).json({ message: 'Registration successful!' });
    } catch (error) {
        return res.status(500).json({ error: 'Error registering user: ' + error });
    }
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});