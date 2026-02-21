# COMP229 Assignment 2 - Portfolio Backend

Student Name: Roman Irshad
Course: COMP229

## How to Run

1. Open terminal in project folder
2. Run:
   npm install
3. Create a .env file in root with:

   PORT=3000
   MONGO_URI=mongodb+srv://portfolioUser:Roman2005@cluster0.60b5lf1.mongodb.net/portfolio?retryWrites=true&w=majority

4. Run:
   npm run dev

Server runs on:
http://localhost:3000

## API Endpoints

### Services
POST   /api/services
GET    /api/services
GET    /api/services/:id
PUT    /api/services/:id
DELETE /api/services/:id

### Projects
POST   /api/projects
GET    /api/projects
GET    /api/projects/:id
PUT    /api/projects/:id
DELETE /api/projects/:id

### References
POST   /api/references
GET    /api/references
GET    /api/references/:id
PUT    /api/references/:id
DELETE /api/references/:id

### Users
POST   /api/users
GET    /api/users
GET    /api/users/:id
PUT    /api/users/:id
DELETE /api/users/:id