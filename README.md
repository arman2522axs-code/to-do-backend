Project Overview

This project implements a RESTful API for a To-Do List application using:

Node.js

Express.js

MongoDB

Mongoose

The API supports full CRUD operations:

Create a task

Read all tasks

Read a single task

Update a task

Delete a task

The project follows a modular MVC (Model-View-Controller) architecture to ensure clean code organization and maintainability.

🛠 Technologies Used

Node.js

Express.js

MongoDB

Mongoose

dotenv

cors

📂 Project Structure
todo-backend/
│
├── controllers/
├── services/
├── routes/
├── models/
├── config/
├── server.js
├── package.json
├── .env (not pushed)
└── README.md

⚙️ Setup & Installation
1️⃣ Clone the Repository
git clone <repository-link>
cd todo-backend

2️⃣ Install Dependencies
npm install

3️⃣ Create Environment File

Create a .env file in the root directory and add:

PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/todoDB


If using MongoDB Atlas, replace MONGO_URI with your Atlas connection string.

4️⃣ Start the Server

For development:

npm run dev


For normal start:

npm start


Server runs at:

http://localhost:5000

📡 API Endpoints
Method	Endpoint	Description
POST	/api/tasks	Create task
GET	/api/tasks	Get all tasks
GET	/api/tasks/:id	Get single task
PUT	/api/tasks/:id	Update task
DELETE	/api/tasks/:id	Delete task
🧪 Testing

All APIs were tested using Postman.

⚠️ Challenges Faced
1️⃣ Understanding MVC Structure

Initially, organizing the project into controllers, services, and routes was confusing.
I solved this by clearly separating responsibilities:

Routes → Handle endpoints

Controllers → Handle request/response

Services → Handle database logic

2️⃣ Handling Asynchronous Operations

Managing async/await and handling errors properly required attention.
I used try-catch blocks in controllers to handle errors efficiently.

3️⃣ MongoDB Connection Issues

Faced connection errors due to incorrect URI format.
Solved by properly configuring .env and using dotenv.

4️⃣ Validation and Error Handling

Ensuring required fields like title are validated.
Added manual validation checks in controllers.

✅ Best Practices Followed

Clean folder structure (MVC architecture)

Modular code organization

Environment variables for configuration

Proper error handling with status codes

RESTful API standards

Used async/await

.gitignore to avoid pushing node_modules and .env
