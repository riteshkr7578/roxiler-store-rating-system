const express = require("express");
const router = express.Router();

const { verifyToken } = require("../middleware/authMiddleware");
const { allowRoles } = require("../middleware/roleMiddleware");

const {
  addUser,
  addStore,
  getDashboardStats,
  getAllUsers,
  getAllStores
} = require("../controllers/adminController");

router.post("/add-user", verifyToken, allowRoles("ADMIN"), addUser);
router.post("/add-store", verifyToken, allowRoles("ADMIN"), addStore);

router.get("/dashboard", verifyToken, allowRoles("ADMIN"), getDashboardStats);
router.get("/users", verifyToken, allowRoles("ADMIN"), getAllUsers);
router.get("/stores", verifyToken, allowRoles("ADMIN"), getAllStores);

module.exports = router;
