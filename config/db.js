const sql = require('mssql');

const dbConfig = {
    server: process.env.DB_SERVER,
    database: process.env.DB_DATABASE,
    options: {
        encrypt: false,
        trustServerCertificate: true
    }
};

const connectDB = async () => {
    try {
        await sql.connect(dbConfig);
        console.log('✅ MSSQL Connected');
    } catch (error) {
        console.error('❌ DB Connection Failed:', error.message);
        throw error;
    }
};

module.exports = sql;
module.exports.connectDB = connectDB;
