const express = require('express');
const morgan = require('morgan');
const path = require('path');

// Import the data
const topSpots = require('./data.json');

// Create the Express app
const app = express();

// Use morgan for logging (dev format)
app.use(morgan('dev'));


app.get('/data', (req, res) => {
  res.status(200).json(topSpots);
});


app.get('/', (req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html' });
  res.end('<h1>Welcome to the Top Spots Server</h1><p>Access <a href="/data">/data</a> to see the top spots JSON data.</p>');
});

module.exports = app;