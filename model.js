const mongoose = require('mongoose');

const Data = new mongoose.Schema({
    name: { type: String, required:true},
    qty: { type: Number, required:true},
    price: { type: Number, required:true},
    range: { type: [String], required:true}, // Array of String
    image:{ type: String, required:true},
});

const exData = mongoose.model('ProductDetails', Data);
module.exports = exData;
