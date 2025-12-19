const mongoose = require("mongoose");


const connectDb = async () => {
    try{
        await mongoose.connect(process.env.MONGO_URL);
        console.log("Connected to MongoDB");
    }
    catch(error){
        console.log("MongoDB connection failed");
        throw error;
    }
};

module.exports = connectDb;