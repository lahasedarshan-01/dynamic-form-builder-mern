const express = require("express");

const router = express.Router();

const {
  submitResponse,
  getResponses
} = require("../controllers/responseController");

// Submit Response
router.post("/", submitResponse);

// Get All Responses of One Form
router.get("/:formId", getResponses);

module.exports = router;