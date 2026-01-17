const express = require("express");
const router = express.Router();

const { verifyToken } = require("../middleware/authMiddleware");
const { allowRoles } = require("../middleware/roleMiddleware");

const {
  getStoreDashboard
} = require("../controllers/storeOwnerController");

router.get(
  "/dashboard",
  verifyToken,
  allowRoles("STORE_OWNER"),
  getStoreDashboard
);

module.exports = router;
