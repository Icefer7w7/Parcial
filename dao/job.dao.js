const db = require('../services/mysql.service');

// Obtener todos los jobs
const getAll = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM job');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Obtener job por ID
const getById = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM job WHERE id = ?', [req.params.id]);
    if (!rows[0]) return res.status(404).json({ error: 'No encontrado' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Crear job
const create = async (req, res) => {
  try {
    const { name, offer } = req.body;
    if (!name || !offer) {
      return res.status(400).json({ error: 'Bad Request: name y offer son requeridos' });
    }
    const [result] = await db.query(
      'INSERT INTO job (name, offer) VALUES (?, ?)',
      [name, offer]
    );
    res.status(201).json({ id: result.insertId, name, offer });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { getAll, getById, create };
