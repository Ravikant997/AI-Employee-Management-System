
const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");

const {
  addEmployee,
  getEmployees,
  updateEmployee,
  deleteEmployee,
  searchEmployee
} = require("../controllers/employeeController");

router.post("/", auth, addEmployee);
router.get("/", auth, getEmployees);
router.put("/:id", auth, updateEmployee);
router.delete("/:id", auth, deleteEmployee);
router.get("/search/filter", auth, searchEmployee);

module.exports = router;
