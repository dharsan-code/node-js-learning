const mysql = require('mysql2/promise');

const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: 'Dharsan@123',
    database: 'userdb',
    waitForConnections: true,
    connectionLimit: 10
})

module.exports = pool;