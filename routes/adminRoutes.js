const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");
const { getStats, getUsers } = require("../controllers/adminController");

const router = express.Router();

router.get("/stats", authMiddleware, adminMiddleware, getStats);
router.get("/users", authMiddleware, adminMiddleware, getUsers);

module.exports = router;
