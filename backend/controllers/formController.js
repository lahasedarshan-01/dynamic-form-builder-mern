const Form = require("../models/Form");

// Create New Form
const createForm = async (req, res) => {

  try {

    const form = await Form.create(req.body);

    res.status(201).json({
      success: true,
      message: "Form Created Successfully",
      data: form
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};

// Get All Forms
const getForms = async (req, res) => {

  try {

    const forms = await Form.find();

    res.status(200).json({
      success: true,
      count: forms.length,
      data: forms
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};

module.exports = {
  createForm,
  getForms
};