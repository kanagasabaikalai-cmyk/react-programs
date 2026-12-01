const mongoose = require('mongoose');

const FormatSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  idno: {
    type: Number,
    required: true,
    unique: true
  },
  email: {
    type: String,
    required: true
  },
  phone: {
    type: Number,
    required: true
  }
});

module.exports = mongoose.model('Format', FormatSchema);