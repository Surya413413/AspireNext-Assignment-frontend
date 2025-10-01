AspireNext Assignment - Frontend

### Project Overview

AspireNext is a College Dashboard web application that allows users to:

Explore and search for colleges.

Add colleges to favorites.

Read and write reviews.

This repository contains the frontend of the application, built using React.js and styled with Tailwind CSS.

 ### Tech Stack

Frontend: React.js (Functional Components, Hooks)

Routing: React Router DOM

Styling: Tailwind CSS, Custom CSS

Icons: React Icons (FontAwesome & Material Icons)

State Management: React useState and useEffect

API Requests: Fetch API

 ### Features

Home Page

Modern landing page with gradient background.

Highlights features: Smart Search, Real Reviews, Save Favorites.

“Get Started” button navigates to Colleges page.

Colleges Page

List of colleges fetched from backend API.

Add to favorites functionality with alert confirmation.

Display college details: name, location, course, fee.

Favorites Page

Lists all favorite colleges for the logged-in user.

Remove colleges from favorites.

Displays favorite college details with emoji icons.

Responsive Design

Fully responsive across mobile, tablet, and desktop.

Gradient background for modern UI feel.

###  Getting Started
1. Clone the repository
git clone https://github.com/Surya413413/AspireNext-Assignment-frontend.git
cd AspireNext-Assignment-frontend

2. Install dependencies
npm install

3. Run the app locally
npm start


The app will run on http://localhost:3000

Make sure your backend server is running on http://localhost:5000

### Usage

Click “Get Started” on the Home Page to navigate to the Colleges page.

Browse colleges and click the  Favorite button to save them.

View all favorites on the Favorites page and remove if needed.

### API Endpoints (Backend)

The frontend interacts with the backend API:

Endpoint	Method	Description
/colleges	GET	Fetch all colleges (supports filters)
/favorites	POST	Add a college to favorites
/favorites/:user_id	GET	Get all favorites for a user
/favorites/:user_id/:id	DELETE	Remove a favorite by favorite_id
###  Styling & UI

Gradient backgrounds for modern look.

Card-based layout for colleges and favorites.

Emoji icons used for visual appeal

### File Structure
frontend/
├─ public/
│  └─ index.html
├─ src/
│  ├─ components/
│  │  └─ CollegeCard.js
│  ├─ pages/
│  │  ├─ Home.js
│  │  ├─ Colleges.js
│  │  └─ Favorites.js
│  ├─ App.js
│  ├─ index.js
│  └─ App.css
├─ package.json
└─ README.md

### Notes

Replace user_id in favorites functions with the logged-in user’s ID when authentication is implemented.

Tailwind CSS is used; you can add custom CSS in App.css for additional styling.

### Author

GitHub: https://github.com/Surya413413
