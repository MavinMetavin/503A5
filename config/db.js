const mongoose = require('mongoose');

const connectDB = async () => { //func for connect to DB
    mongoose.set('strictQuery', true);
    const conn = await mongoose.connect(process.env.MONGO_URI); //async func wait from out source

    console.log(`MongoDB Connected: ${conn.connection.host}`); //just to know it connected
}

module.exports = connectDB;