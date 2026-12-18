CareerTrack – Internship & Job Application Tracker

A MERN Stack full-stack web application that helps users manage internship and job applications efficiently.

Features

* User registration and login
* Secure authentication and protected routes
* Add, view, edit and delete job applications
* Track company names, job roles and application dates
* Track application status (Applied, Interview, Offer, Rejected)
* Store job links and personal notes
* Manage interview dates and interview rounds
* Set application priority
* Search applications by company or role
* Filter applications by status
* Dashboard with application statistics
* Form validation and API error handling

Technology Stack

* React.js (Vite)
* Node.js
* Express.js
* MongoDB
* Mongoose
* JavaScript
* CSS

Project Structure

internship-job-tracker/
  client/
    React frontend
  server/
    Express backend
    Models
    Routes
    Middleware

Prerequisites

* Node.js and npm
* MongoDB Community Server or MongoDB Atlas
* Git

Installation and Setup

1. Clone the Repository

git clone YOUR_GITHUB_REPOSITORY_URL
cd internship-job-tracker

2. Backend Setup

cd server
npm install

Create a .env file and configure:

PORT=5000
MONGODB_URI=your_mongodb_connection_string

Start the backend:

npm run dev

API health check:

http://localhost:5000/api/health

3. Frontend Setup

Open another terminal:

cd client
npm install
npm run dev

Open the local URL displayed in the terminal.

API Endpoints

Method	Endpoint	Purpose
GET	/api/applications	Get applications
GET	/api/applications/:id	Get one application
POST	/api/applications	Create application
PUT	/api/applications/:id	Update application
DELETE	/api/applications/:id	Delete application
GET	/api/stats	Dashboard statistics
GET	/api/health	API health check

Authentication endpoints should also be documented according to the actual routes implemented in the project.

Testing Checklist

1. Register a new user.
2. Log in using valid credentials.
3. Test protected application routes.
4. Add a new job application.
5. Edit application details.
6. Update application status.
7. Search by company or role.
8. Filter applications by status.
9. Check dashboard statistics.
10. Delete an application.
11. Test form validation and error handling.

Future Enhancements

* Email notifications for interviews
* Resume uploads
* Advanced analytics and reports
* Improved dashboard visualizations
* Application reminders

Project Purpose

CareerTrack aims to simplify the job search process by providing a centralized platform to organize, manage and monitor internship and job applications.

Author

Developed as a MERN Stack full-stack project.