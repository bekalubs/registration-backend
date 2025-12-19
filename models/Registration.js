const mongoose = require('mongoose');

const registrationSchema = new mongoose.Schema({
    fullName: { type: String, required: true },
    gender: { type: String, required: true },
    region: { type: String, required: true },
    city: { type: String, required: true },
    subCity: { type: String, required: true },
    education: { type: String, required: true },
    ID: { type: String, required: true },
    frontID: { type: String, required: true },
    backID: { type: String, required: true },
    bankReceipt: { type: String, required: true },
    digitalSignature: { type: String, required: true }
});

const Registration = mongoose.model('Registration', registrationSchema);

module.exports = Registration;