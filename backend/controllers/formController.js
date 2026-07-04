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

// Get Single Form
const getFormById = async (req, res) => {
  try {
    const form = await Form.findById(req.params.id);

    if (!form) {
      return res.status(404).json({
        success: false,
        message: "Form Not Found"
      });
    }

    res.status(200).json({
      success: true,
      data: form
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Update Form
const updateForm = async (req, res) => {
  try {
    const form = await Form.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!form) {
      return res.status(404).json({
        success: false,
        message: "Form Not Found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Form Updated Successfully",
      data: form
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Delete Form
const deleteForm = async (req, res) => {
  try {
    const form = await Form.findByIdAndDelete(req.params.id);

    if (!form) {
      return res.status(404).json({
        success: false,
        message: "Form Not Found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Form Deleted Successfully"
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
  getForms,
  getFormById,
  updateForm,
  deleteForm
};