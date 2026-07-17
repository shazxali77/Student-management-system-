# Student Management System (Zero-Dependency)

This is an extremely simple Student Management System built using **pure Node.js** without any external libraries. 

* **No `node_modules` folder is needed!**
* **No `npm install` command is required!**
* **Only 3 files make up the entire project!**

---

## 🛠️ How to Setup & Run

1. **Install Node.js**: Install Node.js from **[nodejs.org](https://nodejs.org)** if you haven't already.
2. **Start the Server**: Open your terminal/command prompt in this project folder and run:
   ```bash
   node server.js
   ```
3. **Open the App**: Go to your web browser and open:  
   👉 **http://localhost:3000**

---

## 📂 Project Structure

* **`server.js`** — The backend server built with pure Node.js (`http` and `fs` modules).
* **`index.html`** — The single frontend file containing HTML, styles, and Javascript together.
* **`students.json`** — The file database storing our student list.

---

## 🎓 Easy Interview Explanation Guide

Use these simple answers to explain this code in your interview:

### 1. Why is there no `node_modules` folder in this project?
* **Answer**: "I built this project using only the **core modules built into Node.js** (`http`, `fs`, and `path`). Since I did not use any third-party frameworks like Express, we do not need to install anything. This keeps the project extremely lightweight, secure, and easy to run immediately on any system."

### 2. How does the pure Node.js server handle requests?
* **Answer**: "We use the built-in `http.createServer` function to listen on port 3000. For every incoming request, we check the URL:
  * If the user visits the home page `/`, we read and return `index.html`.
  * If they call `/api/students`, we read our `students.json` file and send it back as JSON.
  * If they submit the form, we save or update the student list back into `students.json`."

### 3. How does the server read post requests in pure HTTP?
* **Answer**: "In pure Node.js, request bodies are read as a stream of data chunks. We listen to the `'data'` event to collect the chunks of text, and then inside the `'end'` event, we combine the text, parse it with `JSON.parse()`, and update our data."

### 4. How does the Frontend communicate and update?
* **Answer**: "The Frontend (`index.html`) uses JavaScript's built-in `fetch` API to make requests to the backend server. The JavaScript loads the list of students, builds HTML table rows dynamically, and inserts them into the table."
