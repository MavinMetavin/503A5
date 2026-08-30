const express = require('express');
const dotenv = require('dotenv');

// Route files
const hospitals = require('./routes/hospitals.js');

// Load env vars
dotenv.config({path: "./config/config.env"});

const app = express();

// app.get('/', (req,res) => {
//     // res.send('<h1>Hello from express</h1>');
//     res.status(200).json({success:true, data:{id:1}});
// });

// app.get('/api/v1/hospitals', (req,res) => {
//     res.status(200).json({success:true, msg:'show all hospitals'});
// });

// Mount routers
app.use("/api/v1/hospitals", hospitals);

// Start server
const PORT = process.env.PORT || 5003;
app.listen(PORT, console.log('Server running in ', process.env.NODE_ENV, ' mode on port', PORT));