const mongoose = require('mongoose');
const express=require('express')
const initData = require('./data');
const Listing = require('../models/listing');
const app = express();
const port = 8080;

app.get("/",(req,res)=>{
    res.send("hii i am root")
})

app.listen(port,()=>{
    console.log("app is listing")
})


async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/wonderlust');

   
}

main().then(() => console.log(" connected to db")).catch(err => console.log(err));
const initDB = async (req, res) => {
    try {
        await Listing.deleteMany({});
        await Listing.insertMany(initData.data);
        console.log("data was initialized");

        res.send("Database initialized successfully!");   
    } catch (err) {
        console.log(err);
        res.status(500).send("Error initializing database");
    }
};

app.get("/init", initDB);