# Lab Sheet 07 – Answers and practical notes

## Part 2 – Task 2 (check the service)
1. On a normal Windows installation using the lab instructions, the service should be **Running** and its Startup Type should be **Automatic**. Confirm the actual values on your own PC in `services.msc`.
2. If the service is stopped, Compass cannot connect and reports a connection/server selection error (commonly `ECONNREFUSED`). Start the MongoDB Server service again.

## Part 3 – Task 3.1: Predict, then run
1. `db.students.find({ marks: { $lt: 70 } })` returns Kavin (64).
2. `db.students.find({ marks: { $gte: 60, $lte: 80 } })` returns Nimali (78) and Kavin (64).
3. `db.students.countDocuments()` returns `3`.
4. `db.students.find().sort({ name: 1 })` returns students alphabetically: Fathima, Kavin, Nimali.
5. `db.students.find({ name: "kavin" })` returns no documents because string matching is case-sensitive by default. Use `db.students.find({ name: /^kavin$/i })` for a case-insensitive exact-name search.

## Part 3 – Task 3.2: Your own queries
1. `db.students.find({ marks: { $lt: 80 } }, { _id: 0, name: 1, marks: 1 }).sort({ marks: -1 })`
   Result with the original data: Nimali 78, Kavin 64.
2. Before adding a student, the count in module HDIT 12104 is `0`. Insert Sanduni with `db.students.insertOne({ name: "Sanduni", marks: 58, moduleCode: "HDIT 12104" })`; the count becomes `1`.
3. `db.students.aggregate([{ $group: { _id: "$moduleCode", count: { $sum: 1 }, average: { $avg: "$marks" } } }])`
   Before the extra student: HDIT 12103 has 3 students and average 77.67. After Sanduni is inserted, HDIT 12104 has 1 student and average 58.
4. Restore only Nimali (78), Kavin (64), and Fathima (91) before Part 5, using the reset commands in `database/mongosh-commands.js`.

## Part 3 – Task 3.3: Challenge
The second insert using an existing `code` fails with duplicate-key error `E11000` (MongoDB error code 11000). An index helps MongoDB find documents faster; a unique index also prevents duplicate values.

## Part 5 – Task 5: Prove it is the database
1. Tharindu's document has the automatically generated `_id`, timestamps (`createdAt`, `updatedAt`), and the default `moduleCode` field if not supplied. Nimali's original shell-inserted document does not have Mongoose timestamps because it was not created through this Mongoose model. The default `moduleCode` applies when Mongoose creates a document without that field.
2. If Tharindu's marks are changed to 45, `getGrade(45)` returns `C`.
3. `{ "name": "Big", "marks": "lots" }` triggers the marks cast message: `Marks must be a number.` `{ "name": "x" }` triggers `Marks must be a number.` because marks is required. The exact order of validation messages can vary.
4. `abc` is not a valid 24-character hexadecimal ObjectId, so the route rejects it before querying. The example 24-character id is syntactically valid, but if no document has that id, MongoDB returns no document. Both return 404, but for different reasons.
5. MongoDB stores the document persistently, so Tharindu remains after restarting the Node server.

## Part 6 – Task 6: Explain the attack
1. `{ "$ne": "" }` means “not equal to an empty string”. When an attacker supplies it as the `name` value, the filter becomes `{ name: { $ne: "" } }`, which matches every student whose name is not empty. The type check rejects non-string input. `sanitizeFilter` treats suspicious operator objects as values rather than allowing them to act as query operators.
2. With the safe route, the attack receives HTTP `400` and `Name must be text.` With only `sanitizeFilter` enabled and the type check removed, the object is sanitized and does not act as `$ne`; normally it matches no student documents.
3. Keep both protections enabled: the `typeof name !== "string"` check in the route and `mongoose.set("sanitizeFilter", true)` in `db.js`.

## Part 7 – Task 7.3: Full-stack test
Follow the test list on page 23: load the page, add Dilani (88), edit her marks in Compass to 95, restart the server, test invalid name and marks, test a name containing HTML text, remove test students, and stop MongoDB to verify the connection error message.

## Self-check questions (page 25)
1. A database keeps data after the program restarts, allows multiple users/programs to access shared data, and supports persistent querying/updating.
2. MySQL table = MongoDB collection; row = document; column = field; primary key = `_id`.
3. Embed data when it belongs only to one document and is normally read with it. Reference another collection when the related data is shared by many documents.
4. `db.students.find({ marks: { $lt: 40 } }).sort({ marks: 1 })`
5. `$set` adds or changes fields; `$inc` increases/decreases a numeric field; `$unset` removes a field.
6. MongoDB is flexible and does not enforce a fixed document shape by default, so it accepts the misspelled field and text value. Mongoose schema validation and type casting enforce the application's rules before saving through the model.
7. `$group` combines documents into groups and calculates values such as count, average, and maximum. `"$marks"` means the value of each document's `marks` field.
8. `.env` keeps configuration/secrets out of source code and version control. `127.0.0.1` forces IPv4 and avoids a possible `localhost` resolving to IPv6 `::1` when MongoDB listens only on IPv4.
9. NoSQL injection happens when untrusted JSON objects are passed directly into MongoDB filters, allowing operators such as `$ne` to change the query. Defences: check the expected input type and enable Mongoose `sanitizeFilter`.
10. Choose MySQL for structured data with fixed columns and complex relationships/joins. Choose MongoDB for flexible documents with changing fields and JSON-shaped data.

## Important items to complete on your own computer
- Install/start MongoDB and connect Compass.
- Run the commands in `database/mongosh-commands.js` in `mongosh`.
- Create `.env` by copying `.env.example`; do not upload `.env`.
- Run `npm install`, then `npm run dev`.
- Test the API and web page on your machine.
- Export the actual collections from Compass if your lecturer requires Compass exports.
- Take your own screenshots and verify the project before submitting.
