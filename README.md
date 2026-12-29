# Lab Sheet 07 – MongoDB Student Results

ICST HDIT 12103 Website Design and Development.

## Run locally
1. Install MongoDB Community Server and MongoDB Compass.
2. Open this folder in VS Code.
3. Copy `.env.example` to `.env`.
4. Ensure the URI in `.env` is `mongodb://127.0.0.1:27017/icst_results`.
5. In a terminal in this folder, run:
   ```bash
   npm install
   ```
6. Open MongoDB Compass or mongosh and run the setup commands in `database/mongosh-commands.js` (run the initial `use`, `insertMany` commands only once).
7. Start the API:
   ```bash
   npm run dev
   ```
8. Open `http://localhost:3000`.

## API endpoints
- `GET /api/students`
- `GET /api/students?minMarks=70`
- `GET /api/students/summary`
- `GET /api/students/:id`
- `POST /api/students` with JSON `{ "name": "Tharindu", "marks": 35 }`
- `POST /api/students/search` with JSON `{ "name": "Nimali" }`
- `DELETE /api/students/:id`

## Files
- `models/Student.js`: Mongoose schema/model and validation.
- `routes/students.js`: API routes including all three lab TODOs.
- `db.js`: MongoDB connection and query sanitization.
- `utils/grade.js`: ICST grade scale.
- `public/`: frontend HTML, CSS and JavaScript.
- `database/`: mongosh commands and sample JSON.
- `ANSWERS.md`: written task and self-check answers.

Do not commit `.env` or `node_modules`. Check the actual app on your computer and take your own screenshots before submission.
