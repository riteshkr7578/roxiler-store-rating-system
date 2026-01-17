const db = require("../config/db");
const bcrypt = require("bcryptjs");

exports.addUser = async (req, res) => {
  const { name, email, address, password, role } = req.body;

  if (!name || !email || !password || !role) {
    return res.status(400).json({ message: "All fields required" });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const sql = `
    INSERT INTO users (name, email, address, password, role)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.query(sql, [name, email, address, hashedPassword, role], (err) => {
    if (err) {
      return res.status(500).json({ message: "User creation failed" });
    }
    res.status(201).json({ message: "User added successfully" });
  });
};


exports.addStore = (req, res) => {
  const { name, email, address, owner_id } = req.body;

  if (!name || !address) {
    return res.status(400).json({ message: "Store name & address required" });
  }

  const sql = `
    INSERT INTO stores (name, email, address, owner_id)
    VALUES (?, ?, ?, ?)
  `;

  db.query(sql, [name, email, address, owner_id], (err) => {
    if (err) {
      return res.status(500).json({ message: "Store creation failed" });
    }
    res.status(201).json({ message: "Store added successfully" });
  });
};


//dashboard
exports.getDashboardStats = (req, res) => {
  const stats = {};

  db.query("SELECT COUNT(*) AS totalUsers FROM users", (err, u) => {
    stats.users = u[0].totalUsers;

    db.query("SELECT COUNT(*) AS totalStores FROM stores", (err, s) => {
      stats.stores = s[0].totalStores;

      db.query("SELECT COUNT(*) AS totalRatings FROM ratings", (err, r) => {
        stats.ratings = r[0].totalRatings;
        res.json(stats);
      });
    });
  });
};


//view user
exports.getAllUsers = (req, res) => {
  const { name, email, address, role, sort = "name", order = "ASC" } = req.query;

  let sql = "SELECT id, name, email, address, role FROM users WHERE 1=1";
  const params = [];

  if (name) {
    sql += " AND name LIKE ?";
    params.push(`%${name}%`);
  }
  if (email) {
    sql += " AND email LIKE ?";
    params.push(`%${email}%`);
  }
  if (address) {
    sql += " AND address LIKE ?";
    params.push(`%${address}%`);
  }
  if (role) {
    sql += " AND role = ?";
    params.push(role);
  }

  sql += ` ORDER BY ${sort} ${order}`;

  db.query(sql, params, (err, results) => {
    if (err) return res.status(500).json({ message: "Error fetching users" });
    res.json(results);
  });
};


//store ratings
exports.getAllStores = (req, res) => {
  const sql = `
    SELECT s.id, s.name, s.email, s.address,
    AVG(r.rating) AS rating
    FROM stores s
    LEFT JOIN ratings r ON s.id = r.store_id
    GROUP BY s.id
  `;

  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ message: "Error fetching stores" });
    res.json(results);
  });
};

