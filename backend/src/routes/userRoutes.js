const express = require("express");
const router = express.Router();

const { verifyToken } = require("../middleware/authMiddleware");
const { allowRoles } = require("../middleware/roleMiddleware");

const {
  getStoresForUser,
  saveRating
} = require("../controllers/userController");

router.get(
  "/stores",
  verifyToken,
  allowRoles("USER"),
  getStoresForUser
);

router.post(
  "/rate",
  verifyToken,
  allowRoles("USER"),
  saveRating
);

module.exports = router;
