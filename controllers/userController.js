const sql = require('../config/db');

// CREATE USER
exports.createUser = async (req, res) => {
    const { name, email } = req.body;
    try {
        await sql.query`
            INSERT INTO Users (name, email)
            VALUES (${name}, ${email})
        `;
        res.status(201).json({ message: "User created successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// GET ALL USERS
exports.getUsers = async (req, res) => {
    try {
        const result = await sql.query`SELECT * FROM Users`;
        res.json(result.recordset);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// GET USER BY ID
exports.getUserById = async (req, res) => {
    const { id } = req.params;
    try {
        const result = await sql.query`
            SELECT * FROM Users WHERE id = ${id}
        `;
        res.json(result.recordset[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// UPDATE USER
exports.updateUser = async (req, res) => {
    const { id } = req.params;
    const { name, email } = req.body;
    try {
        await sql.query`
            UPDATE Users SET name=${name}, email=${email}
            WHERE id=${id}
        `;
        res.json({ message: "User updated successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// DELETE USER
exports.deleteUser = async (req, res) => {
    const { id } = req.params;
    try {
        await sql.query`
            DELETE FROM Users WHERE id=${id}
        `;
        res.json({ message: "User deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
