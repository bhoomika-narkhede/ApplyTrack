# ApplyTrack – Job Application Tracker

ApplyTrack is a MERN stack web application that helps users organize, manage, and track their job applications in one place.

## Features

- **Add Applications:** Record company name, job role, location, application status and other details.
- **Edit Applications:** Update previously saved application information.
- **Delete Applications:** Remove applications with a confirmation prompt.
- **Search Applications:** Search applications by company name.
- **Filter Applications:** Filter applications based on their current status.
- **Dashboard Statistics:** View application statistics based on the selected filter.
- **Form Validation:** Prevent incomplete application entries.
- **Error Handling:** Display errors when operations fail.

## Tech Stack

**Frontend**
- React 19
- JavaScript
- Vite 8
- CSS

**Backend**
- Node.js
- Express.js 5
- MongoDB
- Mongoose

**Development Tools**
- VS Code
- Git and GitHub
- Code0

## Project Structure

```text
ApplyTrack/
├── client/
│   ├── src/
│   │   ├── App.jsx
│   │   └── App.css
│   ├── package.json
│   └── index.html
│
├── server/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   ├── routes/
│   ├── .env
│   ├── package.json
│   └── server.js
│
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB database
- Git

### 1. Clone the repository

```bash
git clone https://github.com/bhoomika-narkhede/ApplyTrack.git
cd ApplyTrack
```

### 2. Set up the backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` folder and add:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

Replace the placeholder with your MongoDB connection string.

Start the backend:

```bash
npm run dev
```

The backend runs on `http://localhost:5000`.

### 3. Set up the frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

## API

The backend provides REST API endpoints for managing job applications.

Base URL:

```text
http://localhost:5000/api/applications
```

The application supports creating, retrieving, updating and deleting job application records.
## Application Screenshots

### Dashboard
![ApplyTrack Dashboard](screenshots/dashboard.png)

### Add Application
![Add Application](screenshots/add-application.png)

### Edit Application
![Edit Application](screenshots/edit-application.png)

### Delete Application
![Delete Application](screenshots/delete-application.png)

### Search Application
![Search Application](screenshots/search-application.png)

## AI-Assisted Development Experience

Code0 was used as a development assistant during the project to support code understanding, debugging and code review.

### Development Activities

1. **Codebase Understanding:** Used Code0 to help understand the existing project structure and the relationship between frontend and backend components.

2. **Debugging and Implementation Support:** Used Code0 to investigate implementation issues and understand possible solutions. Independently applied and tested the changes.

3. **Frontend Code Review:** Used Code0 to review React state management, JSX rendering, search, filtering and potential improvements. Independently verified the implementation and tested the main application features.

Code0 suggestions were reviewed rather than accepted blindly. Final changes and functionality were independently checked.

## Learning Outcomes

Through this project, I gained practical experience with:

- Building a frontend using React.
- Creating REST APIs using Express.js.
- Connecting an application to MongoDB using Mongoose.
- Managing application state and handling user interactions.
- Debugging and testing frontend and backend functionality.
- Using Git and GitHub for version control.
- Exploring AI-assisted development while independently verifying code.

## Author

**Bhoomika Narkhede**

GitHub: [bhoomika-narkhede](https://github.com/bhoomika-narkhede)

---

*ApplyTrack – Making job application tracking simple and organized.*