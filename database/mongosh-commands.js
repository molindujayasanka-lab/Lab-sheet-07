// Run these commands in mongosh, one section at a time.
use icst_results

db.modules.insertMany([
  { code: "HDIT 12103", title: "Website Design and Development", credits: 15 },
  { code: "HDIT 12104", title: "Database Systems", credits: 15 },
  { code: "HDIT 12105", title: "Networking", credits: 15 }
])

db.students.insertMany([
  { name: "Nimali", marks: 78, moduleCode: "HDIT 12103" },
  { name: "Kavin", marks: 64, moduleCode: "HDIT 12103" },
  { name: "Fathima", marks: 91, moduleCode: "HDIT 12103" }
])

// Task 3.1
db.students.find({ marks: { $lt: 70 } })
db.students.find({ marks: { $gte: 60, $lte: 80 } })
db.students.countDocuments()
db.students.find().sort({ name: 1 })
db.students.find({ name: "kavin" })

// Case-insensitive search for Kavin
db.students.find({ name: /^kavin$/i })

// Task 3.2.1: names and marks below 80, highest marks first, no _id
db.students.find(
  { marks: { $lt: 80 } },
  { _id: 0, name: 1, marks: 1 }
).sort({ marks: -1 })

// Task 3.2.2: count module 12104, add one student, count again
db.students.countDocuments({ moduleCode: "HDIT 12104" })
db.students.insertOne({
  name: "Sanduni",
  marks: 58,
  moduleCode: "HDIT 12104"
})
db.students.countDocuments({ moduleCode: "HDIT 12104" })

// Task 3.2.3: count and average by module
db.students.aggregate([
  {
    $group: {
      _id: "$moduleCode",
      count: { $sum: 1 },
      average: { $avg: "$marks" }
    }
  }
])

// Restore the three original records before Part 5 tests.
// If your collection has other test records, remove them first.
db.students.deleteMany({})
db.students.insertMany([
  { name: "Nimali", marks: 78, moduleCode: "HDIT 12103" },
  { name: "Kavin", marks: 64, moduleCode: "HDIT 12103" },
  { name: "Fathima", marks: 91, moduleCode: "HDIT 12103" }
])

// Part 3.5: overall summary
db.students.aggregate([
  {
    $group: {
      _id: null,
      count: { $sum: 1 },
      average: { $avg: "$marks" },
      highest: { $max: "$marks" },
      passed: {
        $sum: { $cond: [{ $gte: ["$marks", 40] }, 1, 0] }
      }
    }
  }
])

// Part 3.5: join students to modules
db.students.aggregate([
  {
    $lookup: {
      from: "modules",
      localField: "moduleCode",
      foreignField: "code",
      as: "module"
    }
  },
  { $project: { _id: 0, name: 1, marks: 1, "module.title": 1 } }
])

// Optional challenge: unique index. Run only once.
db.modules.createIndex({ code: 1 }, { unique: true })
