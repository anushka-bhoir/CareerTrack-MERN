CareerTrack – Internship and Job Application Tracker

A MERN Stack web application designed to help students and job seekers manage internship and job applications in one place. CareerTrack provides a centralized dashboard to track application progress, organize opportunities, manage interview schedules, and monitor job-search activities.

1. Project Overview

CareerTrack is a full-stack web application developed using the MERN stack (MongoDB, Express.js, React.js, and Node.js).

The application allows users to register, log in securely, add job and internship applications, update their application status, schedule interviews, and monitor their progress through a dashboard.

The main goal of CareerTrack is to simplify the job-search process by providing an organized and user-friendly application tracking system.

2. Features and Functionality

User Authentication

* User registration and login.
* JWT-based authentication.
* Protected application routes.
* Secure, user-specific application management.
* Automatic logout when an authentication session expires.

Application Management

* Add new internship and job applications.
* Edit existing application details.
* Delete applications.
* Track application status:
    * Applied
    * Interview
    * Offer
    * Rejected
* Assign priority levels:
    * Low
    * Medium
    * High
* Add notes to individual applications.

Dashboard and Statistics

* View total applications.
* Monitor application progress.
* View application status breakdown.
* Track upcoming interviews.
* Get an overview of job-search activities.

Search and Organization

* Search applications.
* Filter applications by status.
* Sort applications.
* Organize applications according to priority.

Interview Tracking

* Maintain interview schedules.
* Track upcoming interviews.
* Store interview-related information.

3. Technologies Used

Technology	Purpose
React.js	Frontend development
Vite	Frontend build tool
Node.js	Backend runtime
Express.js	Backend framework and REST APIs
MongoDB	Database
Mongoose	Database modeling
JavaScript	Application programming
JWT	Authentication
CSS	User interface styling
LocalStorage	Client-side session storage

4. Application Architecture

CareerTrack follows a client-server architecture using the MERN stack.

Architecture Overview

              USER
                |
                v
       REACT FRONTEND
          (Vite)
                |
                v
        EXPRESS SERVER
                |
          REST API ROUTES
                |
        AUTH MIDDLEWARE
                |
                v
         MONGODB DATABASE
                |
          MONGOOSE MODELS
                |
                v
        API RESPONSE
                |
                v
        REACT DASHBOARD

Frontend Architecture

The frontend is developed using React.js and Vite.

Main responsibilities:

* User authentication interface.
* Dashboard and statistics.
* Application management forms.
* Application listing and filtering.
* Interview tracking.
* API communication with the backend.

Backend Architecture

The backend is developed using Node.js and Express.js.

Main components:

Models

* User.js – Manages user information.
* Application.js – Stores job and internship application details.

Routes

* /api/auth – Handles registration and login.
* /api/applications – Handles application CRUD operations.
* /api/health – Provides backend health information.
* /api/stats – Provides dashboard statistics.

Middleware

* auth.js – Verifies JWT tokens and protects authorized routes.

Database Architecture

MongoDB is used to store application and user information.

Mongoose provides schema-based data modeling and validation.

Applications are associated with authenticated users to maintain user-specific records.

5. Project Structure

internship-job-tracker/
│
├── client/
│   ├── src/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── ...
│
├── server/
│   ├── models/
│   │   ├── User.js
│   │   └── Application.js
│   │
│   ├── routes/
│   │   ├── auth.js
│   │   └── applications.js
│   │
│   ├── middleware/
│   │   └── auth.js
│   │
│   ├── package.json
│   └── ...
│
└── README.md

Note: This is a simplified representation of the project structure.

6. Setup and Installation

Follow these steps to run CareerTrack locally.

Prerequisites

Make sure you have installed:

* Node.js
* npm
* MongoDB
* Git

Step 1: Clone the Repository

git clone YOUR_GITHUB_REPOSITORY_URL

Navigate into the project:

cd internship-job-tracker

Step 2: Install Backend Dependencies

cd server
npm install

Step 3: Configure Environment Variables

Create a .env file inside the server directory.

Configure the environment variables required by the backend, including:

PORT=5000
MONGO_URI=mongodb+srv://anushkabhoir2012_db_user:Anudolly20@careertrackcluster.lmvp1pp.mongodb.net/test
JWT_SECRET=085975d38bf939819a80d00e39963a89012ee75c2cea87fa8cbe2547d603864b59ccedc2d64c9631024d1602df250db7f5109415d623c547cb00da5e203a7bc9

Use the exact variable names expected by your backend configuration.

Never upload your actual .env file or secret credentials to GitHub.

Step 4: Install Frontend Dependencies

Open another terminal:

cd client
npm install

7. Running the Application

Start the Backend

Navigate to the server directory and run the development or start script configured in its package.json.

For example:

npm run dev

Start the Frontend

Navigate to the client directory:

npm run dev

Vite will display the local frontend URL in the terminal.

Open that URL in your browser to access CareerTrack.

Use the actual scripts defined in each package.json if their names differ from these examples.

8. Screenshots and Demonstration

Screenshots of the actual application can be added here to demonstrate its functionality.

Dashboard

Authentication

Application Management

Application Demonstration

Add a short screen recording or demonstration video showing:

1. User registration and login.
2. Dashboard statistics.
3. Adding a new job application.
4. Updating application status.
5. Searching and filtering applications.
6. Managing interview schedules.

Replace the screenshot placeholders with actual screenshots from your application.

9. AI-Assisted Development Experience – Code0

Code0 was used as an AI-assisted development tool during the development and improvement of CareerTrack.

It helped with understanding the existing codebase, reviewing application architecture, identifying code quality issues, and implementing an approved improvement.

AI assistance was used alongside manual review and verification to maintain the existing application functionality.

Specific Code0 Activities

1. Project Structure and Architecture Analysis

* Asked Code0 to analyze the existing CareerTrack MERN project.
* Reviewed frontend and backend folder structures.
* Examined API routes, MongoDB models, authentication, and existing features.
* Used the analysis to understand the overall application architecture.

2. Code Quality Analysis

* Asked Code0 to identify a useful code quality improvement.
* Reviewed duplicated authentication error-handling logic in client/src/App.jsx.
* Discussed the problem and proposed solution before making changes.

3. Centralized Authentication Error Handling

* Used Code0 to implement centralized HTTP 401 Unauthorized error handling.
* Moved the API request helper inside the React App component.
* Updated the request helper to handle expired sessions automatically.
* Removed duplicated 401 handling from loadData(), submit(), and remove().

4. Code Review and Verification

* Reviewed the modified App.jsx sections with Code0.
* Checked that the duplicated error-handling blocks had been removed.
* Confirmed that the intended changes were working through application testing.

My Role in AI-Assisted Development

Code0 assisted with code analysis and implementation, but development decisions were made through review and approval.

I reviewed the proposed changes, approved the implementation, and checked the application’s functionality after the modification.

This experience helped me understand how AI development tools can support code quality, debugging, code maintenance, and full-stack application development.

10. Future Enhancements

Possible improvements for future versions include:

* Email notifications for interview schedules.
* Resume upload and management.
* Export application records to CSV or PDF.
* Enhanced dashboard analytics.
* Interview preparation resources.
* Improved automated testing.

These are potential future enhancements and are not claimed as existing functionality.

11. Learning Outcomes

Through this project, I gained practical experience in:

* Full-stack web application development.
* React component development.
* REST API development using Express.js.
* MongoDB database management.
* JWT authentication and protected routes.
* CRUD operations.
* Frontend and backend integration.
* AI-assisted software development.
* Code quality and maintainability.

12. Conclusion

CareerTrack demonstrates the practical implementation of a full-stack MERN application designed to solve a real-world problem.

The project combines authentication, application management, interview tracking, and dashboard analytics into one platform.

It also provided valuable experience in using AI-assisted development tools such as Code0 to analyze existing code, identify improvements, and enhance code maintainability while preserving existing functionality.

⸻

Project Name: CareerTrack – Internship and Job Application Tracker

Technology Stack: MERN (MongoDB, Express.js, React.js, Node.js)

Project Type: Full-Stack Web Application

Development Approach: Full-Stack Development with AI-Assisted Code Improvement