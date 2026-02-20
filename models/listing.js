const mongoose = require('mongoose');
const Schema = mongoose.Schema;

let listingSchema = new Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },

   
    image: {
        filename: { type: String},
        url: {
            type: String,
           default:"https://plus.unsplash.com/premium_photo-1733306507372-5c7e3c960df7?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            
        }
    },

    price: {
        type: Number,
        default: 0,
        required: true
    },

    location: {
        type: String,
        required: true
    },

    country: {
        type: String,
        required: true
    }
});

module.exports = mongoose.model("Listing", listingSchema);
