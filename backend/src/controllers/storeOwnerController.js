const db = require("../config/db");

exports.getStoreDashboard = (req, res) => {
  const ownerId = req.user.id;

  // Step 1: Check if store exists for this owner
  const storeSql = `SELECT id FROM stores WHERE owner_id = ?`;

  db.query(storeSql, [ownerId], (err, stores) => {
    if (err) {
      return res.status(500).json({ message: "Error fetching store" });
    }

    // No store assigned
    if (stores.length === 0) {
      return res.json({
        averageRating: null,
        ratings: [],
        message: "No store assigned to this owner"
      });
    }

    const storeId = stores[0].id;

    // Step 2: Fetch ratings
    const ratingsSql = `
      SELECT u.name, u.email, r.rating
      FROM ratings r
      JOIN users u ON r.user_id = u.id
      WHERE r.store_id = ?
    `;

    db.query(ratingsSql, [storeId], (err, ratings) => {
      if (err) {
        return res.status(500).json({ message: "Error fetching ratings" });
      }

      // Step 3: Fetch average rating
      const avgSql = `
        SELECT AVG(rating) AS avgRating
        FROM ratings
        WHERE store_id = ?
      `;

      db.query(avgSql, [storeId], (err, avg) => {
        if (err) {
          return res.status(500).json({ message: "Error fetching average rating" });
        }

        res.json({
          averageRating: avg[0].avgRating, 
          ratings
        });
      });
    });
  });
};
