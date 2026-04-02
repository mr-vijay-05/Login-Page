const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  googleId: String,
  password: String,
  mobile: String,
});

module.exports = mongoose.model('User', userSchema);