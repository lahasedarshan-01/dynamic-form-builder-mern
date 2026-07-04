const Response = require("../models/Response");

// Save Response
const submitResponse = async (req, res) => {

  try {

    const response = await Response.create(req.body);

    res.status(201).json({
      success: true,
      message: "Response Submitted Successfully",
      data: response
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};

// Get Responses of One Form
const getResponses = async (req, res) => {

  try {

    const responses = await Response.find({
      formId: req.params.formId
    });

    res.status(200).json({
      success: true,
      data: responses
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};

module.exports = {
  submitResponse,
  getResponses
};