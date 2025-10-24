// backend/server.js
const express = require('express');
const createTables = require('./db/dbSetup.js');

const app = express();
app.use(express.json());

// Test route
app.get('/', (req, res) => res.send("Backend Running..."));



app.listen(5000, () => console.log("Server running on port 5000"));
// Call the table creation function once when server starts
createTables();