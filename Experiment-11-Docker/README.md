# Experiment 11: Dockerizing Node.js and MongoDB Application

## Aim
To understand Docker and prepare a Node.js application with MongoDB for containerization.

## Technologies Used
- Node.js
- Express.js
- MongoDB
- Mongoose
- Docker
- Docker Compose

## Files
- Dockerfile
- .dockerignore
- docker-compose.yml
- server.js
- package.json

## Procedure
1. Created a Node.js application using Express and MongoDB.
2. Prepared a Dockerfile using an official Node.js image.
3. Configured .dockerignore to exclude unnecessary files.
4. Created a Docker Compose configuration for Node.js and MongoDB.
5. Configured application port and MongoDB connection.
6. Prepared the project for containerization.

## Docker Commands
docker compose build
docker compose up -d
docker compose ps
docker compose logs app
docker compose down

## Result
Successfully prepared a Node.js and MongoDB application for Docker containerization. Actual image building and container execution require Docker Desktop.
