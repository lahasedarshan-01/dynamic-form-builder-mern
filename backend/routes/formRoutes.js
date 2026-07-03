const express = require("express");

const router = express.Router();

const {
  createForm,
  getForms
} = require("../controllers/formController");

// Get All Forms
router.get("/", getForms);

// Create Form
router.post("/", createForm);

module.exports = router;