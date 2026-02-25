const mysql = require('mysql2/promise');

const pool = mysql.createPool({
    host: '127.0.0.1',
    user: 'root',
    password: '',
    database: 'konyvek',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

//!SQL Queries
async function selectall() {
    const query = 'SELECT * FROM konyvtabla;';
    const [rows] = await pool.execute(query);
    return rows;
}

async function addBook() {
    const query =
        'INSERT INTO(cim, szerzo, kiado, kiadas_eve, oldalak_szama, mufaj, ar) VALUES(?, ?, ?, ?, ?, ?, ?)';
    const [rows] = await pool.execute(query, [
        cim,
        szerzo,
        kiado,
        kiadas_eve,
        oldalak_szama,
        mufaj,
        ar
    ]);
    return rows;
}

//!Export
module.exports = {
    selectall,
    addBook
};
