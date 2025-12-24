const mongoose = require("mongoose");

const progressSchema = new mongoose.Schema({
  studentId: mongoose.Schema.Types.ObjectId,
  lessonId: mongoose.Schema.Types.ObjectId,
  percentage: Number
});

module.exports = mongoose.model("Progress", progressSchema);
