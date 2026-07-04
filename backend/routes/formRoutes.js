const express = require("express");

const router = express.Router();

const {
  createForm,
  getForms,
  getFormById,
  updateForm,
  deleteForm
} = require("../controllers/formController");
// Get All Forms
router.get("/", getForms);
// Get Single Form
router.get("/:id", getFormById);

// Create Form
router.post("/", createForm);

// Update Form
router.put("/:id", updateForm);

// Delete Form
router.delete("/:id", deleteForm);

module.exports = router;