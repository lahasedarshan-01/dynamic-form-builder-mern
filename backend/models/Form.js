const mongoose = require("mongoose");

const fieldSchema = new mongoose.Schema({

  id: {
    type: Number,
    required: true
  },

  type: {
    type: String,
    required: true
  },

  label: {
    type: String,
    required: true
  },

  placeholder: {
    type: String,
    default: ""
  },

  options: {
    type: [String],
    default: []
  },

  required: {
    type: Boolean,
    default: false
  },

  minLength: {
    type: Number,
    default: 0
  },

  maxLength: {
    type: Number,
    default: 100
  }

});

const formSchema = new mongoose.Schema({

  title: {
    type: String,
    required: true
  },

  description: {
    type: String,
    default: ""
  },

  fields: [fieldSchema]

}, {
  timestamps: true
});

module.exports = mongoose.model("Form", formSchema);