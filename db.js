const mysdl = require('mysql2');
require('dotenv').config();

const db = mysdl.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

db.connect((err) => {
    if (err) {
        console.error('DB Connection failed:', err);
    } else {
        console.log('DB Connected successfully');
    }
});

module.exports = db;