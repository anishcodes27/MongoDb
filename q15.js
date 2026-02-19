//use lms

//users collection
db.users.insertOne({
  _id: "u1",
  name: "Rahul Dev",
  email: "rahul@gmail.com",
  password: "1234",
  role: "student", // student | instructor | admin
});

db.users.insertOne({
  _id: "u2",
  name: "Aryan",
  email: "aryan@gmail.com",
  password: "1234",
  role: "instructor", // student | instructor | admin
});

db.users.insertOne({
  _id: "u3",
  name: "admin",
  email: "admin@gmail.com",
  password: "1234",
  role: "admin", // student | instructor | admin
});

//course collection
db.courses.insertOne({
  _id: "c1",
  title: "MongoDB for Beginners",
  description: "Learn MongoDB from scratch",
  instructorId: "u2",
  price: 1999,
});

db.courses.insertOne({
  _id: "c2",
  title: "Nodejs for Beginners",
  description: "Learn Nodejs",
  instructorId: "u2",
  price: 2000,
});


//modules collection
db.modules.insertOne({
  _id: "m1",
  courseId: "c1",
  title: "Introduction to MongoDB",
  order: 1,
});

db.modules.insertOne({
  _id: "m2",
  courseId: "c1",
  title: "CRUD Operation",
  order: 2,
});

db.modules.insertOne({
  _id: "m3",
  courseId: "c1",
  title: "Aggregate Pipelines",
  order: 3,
});

//modules collection for nodejs course
db.modules.insertOne({
    _id: "m4",
    courseId: "c2",
    title: "Introduction to Node.js",
    order: 1,
});

db.modules.insertOne({
    _id: "m5",
    courseId: "c2",
    title: "Express Framework",
    order: 2,
});

db.modules.insertOne({
    _id: "m6",
    courseId: "c2",
    title: "Working with APIs",
    order: 3,
});

//lesson collection
db.lessons.insertOne({
  _id: "l1",
  moduleId: "m1",
  title: "What is MongoDB?",
  description: "MongoDB is a document database.",
  order: 1,
});

//enrollment collection
db.enrollments.insertOne({
  studentId: "u1",
  courseId: "c1",
});

//lesson progress collection
db.lessonProgress.insertOne({
  studentId: "u1",
  lessonId: "l1",
  isCompleted: true,
});

//quizzes collection
db.quizzes.insertOne({
  _id: ObjectId,
  lessonId: "l1",
  questions: [
    {
      question: "MongoDB is?",
      options: ["SQL DB", "NoSQL DB", "File System"],
      correctAnswer: "NoSQL DB",
    },
  ],
});





// Display all courses with sorted modules:

db.courses.aggregate([
  {
    $lookup: {
      from: "modules",
      let: { cid: "$_id" },
      pipeline: [
        { $match: { $expr: { $eq: ["$courseId", "$$cid"] } } },
        { $sort: { order: 1 } },
        { $project: { _id: 1, title: 1, order: 1 } }
      ],
      as: "modules"
    }
  },
  { $project: { _id: 1, title: 1, description: 1, price: 1, modules: 1 } }
])



//Display the user name and the courses they are enrolled in 

db.users.aggregate([
  {
    $lookup: {
      from: "enrollments",
      let: { uid: "$_id" },
      pipeline: [
        { $match: { $expr: { $eq: ["$studentId", "$$uid"] } } },
        { $project: { _id: 0, courseId: 1 } }
      ],
      as: "enrollments"
    }
  },
  {
    $lookup: {
      from: "courses",
      let: { cids: "$enrollments.courseId" },
      pipeline: [
        { $match: { $expr: { $in: ["$_id", { $ifNull: ["$$cids", []] }] } } },
        { $project: { _id: 1, title: 1, description: 1, price: 1 } }
      ],
      as: "courses"
    }
  },
  { $project: { _id: 1, name: 1, email: 1, courses: 1 } }
])





db.modules.find(
    {courseId: 'c1'}
)


db.modules.find({moduleId:'m1'})




//enroll u1 to c1
db.enrollments.insertOne({
    courseId:'c1',
    studentId:'u1'
})



//mark it complete when u1 hits complete  button
db.lessonProgress.insertOne({
    studentId:'u1',
    lessonId:'l1',
    isCompleted:true
})


//check whether it is complete or not
db.lessonProgress.find({
    lessonId:'l1',
    studentId:'u1',
})


//change password

db.users.updateOne(
    {_id:'u1'},
    {$set:{password:'abc'}}
)



