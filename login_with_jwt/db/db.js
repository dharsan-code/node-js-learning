const db = require('mysql2/promise');
require('dotenv').config();

const pool = db.createPool({
    host: process.env.HOST,
    user: process.env.DB_USERNAME,
    password: process.env.PASSWORD,
    database: process.env.DATABASE,
    waitForConnections: process.env.CONNECTIONS,
    connectionLimit: process.env.CONNECTIONLIMIT,
    queueLimit: 0 
});

module.exports = pool;