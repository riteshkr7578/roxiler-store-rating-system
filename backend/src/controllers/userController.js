const db = require("../config/db");

//view store
exports.getStoresForUser = (req, res) => {
  const userId = req.user.id;
  const { search } = req.query;

  let sql = `
    SELECT s.id, s.name, s.address,
    AVG(r.rating) AS overallRating,
    ur.rating AS userRating
    FROM stores s
    LEFT JOIN ratings r ON s.id = r.store_id
    LEFT JOIN ratings ur 
      ON s.id = ur.store_id AND ur.user_id = ?
  `;

  const params = [userId];

  if (search) {
    sql += " WHERE s.name LIKE ? OR s.address LIKE ?";
    params.push(`%${search}%`, `%${search}%`);
  }

  sql += " GROUP BY s.id";

  db.query(sql, params, (err, results) => {
    if (err) return res.status(500).json({ message: "Error fetching stores" });
    res.json(results);
  });
};


//rating submit and update
exports.saveRating = (req, res) => {
  const userId = req.user.id;
  const { store_id, rating } = req.body;

  // validation
  if (!store_id || !rating || rating < 1 || rating > 5) {
    return res.status(400).json({ message: "Invalid input" });
  }

  const sql = `
    INSERT INTO ratings (user_id, store_id, rating)
    VALUES (?, ?, ?)
    ON DUPLICATE KEY UPDATE rating = ?
  `;

  db.query(sql, [userId, store_id, rating, rating], (err) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Error saving rating" });
    }

    res.json({ message: "Rating saved successfully" });
  });
};
