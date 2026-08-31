const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

// Route files
const hospitals = require('./routes/hospitals.js');

// Load env vars
dotenv.config({path: "./config/config.env"});

//Connect to database
connectDB();

const app = express();

// app.get('/', (req,res) => {
//     // res.send('<h1>Hello from express</h1>');
//     res.status(200).json({success:true, data:{id:1}});
// });

// app.get('/api/v1/hospitals', (req,res) => {
//     res.status(200).json({success:true, msg:'show all hospitals'});
// });

// body parser
app.use(express.json());

// Mount routers
app.use("/api/v1/hospitals", hospitals);

// Start server
const PORT = process.env.PORT || 5003;
const server = app.listen(PORT, console.log('Server running in ', process.env.NODE_ENV, ' mode on port', PORT));

//Handle unhandled promise rejections
process.on('unhandledRejection',(err,promise)=>{
    console.log(`Error: ${err.message}`); //if error
    //Close server & exit process
    server.close(()=>process.exit(1));
});