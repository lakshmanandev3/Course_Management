const Course = require("../model/courseModel");
const redisClient=require("../Utills/redis")


exports.createCourse = async (req, res) => {
  const course = await Course.create({
    title: req.body.title,
    description: req.body.description,
    teacherId: req.user.id,
  });

  await redisClient.del("courses");

  res.status(201).json(course);
};


exports.getCourses = async (req, res) => {
  const cached = await redisClient.get("courses");

  if (cached) {
    return res.json(JSON.parse(cached));
  }

  const courses = await Course.find();
  await redisClient.set("courses", JSON.stringify(courses), { EX: 60 });

  res.json(courses);
};
