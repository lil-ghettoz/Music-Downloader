const https = require('https');

https.get('https://www.googleapis.com', res => {
    console.log('Successfully connected to the Google APIs server.');
}).on('error', err => {
    console.error('Error connecting to the Google APIs server:', err.message);
});