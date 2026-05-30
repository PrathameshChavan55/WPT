import mysql2 from 'mysql2/promise';

export const pool = mysql2.createPool({
    host:'localhost',
    user: 'root',
    password: 'cdac',
    port:3306,
    database: 'dummy_db',
    connectionLimit: 10,
    waitForConnections: true

})

// export default pool;