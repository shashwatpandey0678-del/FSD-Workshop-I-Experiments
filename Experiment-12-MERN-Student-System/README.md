# Experiment 12: MERN Student Management System

## Aim
To develop a Student Management System using MongoDB, Express.js, React.js and Node.js.

## Technologies
- MongoDB
- Express.js
- React.js
- Node.js
- Vite
- Docker configuration

## Features
- Add student records
- View all students
- Update student records
- Delete student records
- REST API integration
- MongoDB database connectivity

## Backend
The Express server runs on port 5000.

## Frontend
The React application runs on port 5173 during development.

## API Endpoints
| Method | Endpoint | Operation |
|---|---|---|
| GET | /students | View students |
| POST | /students | Add student |
| PUT | /students/:id | Update student |
| DELETE | /students/:id | Delete student |

## Testing
Backend API CRUD operations and React frontend CRUD operations were tested locally. React production build completed successfully.

## Docker
Dockerfile and Docker Compose configuration have been prepared. Actual Docker image build and container execution are pending because Docker is unavailable in the current environment.

## Result
A MERN-based Student Management System was developed and tested locally.
