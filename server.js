// Import only built-in modules. No packages need to be installed!
const http = require('http');
const fs = require('fs').promises;
const path = require('path');

const PORT = 3000;
const FILE_PATH = path.join(__dirname, 'students.json');

// Helper function to read student data from file
async function readStudents() {
  try {
    const data = await fs.readFile(FILE_PATH, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    return []; // Return empty array if file does not exist yet
  }
}

// Helper function to write student data to file
async function writeStudents(students) {
  await fs.writeFile(FILE_PATH, JSON.stringify(students, null, 2), 'utf8');
}

// Create the server
const server = http.createServer(async (req, res) => {
  
  // 1. Serve index.html (The frontend page)
  if (req.url === '/' || req.url === '/index.html') {
    try {
      const htmlContent = await fs.readFile(path.join(__dirname, 'index.html'), 'utf8');
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(htmlContent);
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'text/plain' });
      res.end('Error loading index.html');
    }
    return;
  }

  // 1.5. Handle favicon.ico request to avoid 404 error logs/console errors
  if (req.url === '/favicon.ico') {
    res.writeHead(204);
    res.end();
    return;
  }

  // 2. GET API: Load all students
  if (req.url === '/api/students' && req.method === 'GET') {
    const students = await readStudents();
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(students));
    return;
  }

  // 3. POST API: Add or Update a student record
  if (req.url === '/api/students' && req.method === 'POST') {
    let body = '';
    
    // Read the incoming JSON data from request stream
    req.on('data', chunk => {
      body += chunk.toString();
    });
    
    req.on('end', async () => {
      try {
        const student = JSON.parse(body);
        const students = await readStudents();
        
        if (student.id) {
          // UPDATE MODE: If id is present, find and update the student details
          const index = students.findIndex(s => s.id === student.id);
          if (index !== -1) {
            students[index] = student;
            await writeStudents(students);
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ message: 'Student details updated successfully!' }));
          } else {
            res.writeHead(404, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Student record not found!' }));
          }
        } else {
          // ADD MODE: If id is empty, generate a new unique ID and append
          student.id = Date.now().toString();
          students.push(student);
          await writeStudents(students);
          res.writeHead(201, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ message: 'Student added successfully!' }));
        }
      } catch (err) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Invalid JSON request!' }));
      }
    });
    return;
  }

  // 4. POST API: Delete a student record
  if (req.url.startsWith('/api/students/delete/') && req.method === 'POST') {
    const studentId = req.url.split('/').pop(); // Extract ID from the end of the URL
    let students = await readStudents();
    
    // Filter out the deleted student
    students = students.filter(s => s.id !== studentId);
    await writeStudents(students);
    
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ message: 'Student deleted successfully!' }));
    return;
  }

  // 5. If route does not match, return 404
  res.writeHead(404, { 'Content-Type': 'text/plain' });
  res.end('Endpoint Not Found');
});

// Start listening
server.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
