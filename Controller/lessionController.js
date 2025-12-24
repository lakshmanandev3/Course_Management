const Lesson = require("../model/lessionModel");

exports.addLesson = async (req, res) => {
  const lesson = await Lesson.create({
    courseId: req.params.id,
    title: req.body.title,
    fileUrl: req.file.path
  });

  res.json(lesson);
};
