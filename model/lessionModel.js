const mongoose = require("mongoose");

const lessonSchema = new mongoose.Schema({
  courseId: mongoose.Schema.Types.ObjectId,
  title: String,
  fileUrl: String
});

module.exports = mongoose.model("Lesson", lessonSchema);
