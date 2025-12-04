# Video Sharing Website 🎬  
*A Full-Stack Web Application | Node.js, Express, MySQL, Handlebars*

This project is a fully functional **video sharing platform** built as part of the CSC 317 Web Development course. Users can create accounts, log in, upload videos, edit posts, search for content, and view other user submissions.  

The project demonstrates core full-stack engineering skills including authentication, file uploads, session management, templating, routing, and relational databases.

## 🚀 Features

### 👤 User Accounts
- User registration with validation  
- Secure login/logout  
- Session-based authentication  
- User profile pages  

### 🎥 Video Uploading & Management
- Upload MP4 video files  
- Store metadata in MySQL  
- Display uploaded videos on homepage  
- Edit or delete user-owned posts  

### 📄 Frontend UI
- Built with Handlebars (HBS) templating  
- Reusable layouts and partials  
- Responsive HTML/CSS pages  
- Dynamic pages such as:
  - Home feed  
  - Login / Register  
  - Post Video  
  - View Post  
  - Profile page  

### 🔎 Other Functionality
- Search videos by title  
- Form validation  
- Error handling with custom templates  

---

## 🛠️ Tech Stack

### Frontend
- HTML5  
- CSS3  
- JavaScript  
- Handlebars (HBS templating)

### Backend
- Node.js  
- Express.js  
- Multer (file uploads)  
- Express-Session (auth sessions)  
- Morgan (logging)

### Database
- MySQL2  
- SQL queries for:
  - user accounts  
  - posts  
  - video storage  
  - retrieval & search  

---

How to Run Locally:

git clone https://github.com/ICODENCREATE/video-sharing-website.git
cd video-sharing-website/application

Install dependencies:
npm install

Create a .env file:
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=yourdbname
SESSION_SECRET=yourSecretKey

Run the server:
npm start

Open the site at:
http://localhost:3000


📘 What I Learned:

While building this project, I gained hands-on experience with:

Designing a full-stack MVC-style architecture

Building REST-like Express routes

Working with relational databases and SQL

Handling file uploads via Multer

Using Handlebars layout/partial patterns

Implementing session-based authentication

Debugging backend + frontend integration

Structuring production-quality Node.js apps
