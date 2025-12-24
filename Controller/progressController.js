const Progress = require("../model/progressModel");

exports.updateProgress = async (req, res) => {
  const { lessonId, percentage } = req.body;

  await Progress.findOneAndUpdate(
    { studentId: req.user.id, lessonId },
    { percentage },
    { upsert: true }
  );

  res.json({ success: true });
};
