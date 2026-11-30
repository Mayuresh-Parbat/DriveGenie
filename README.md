# 🚗 DriveGenie — Luxury Car Discovery Platform

DriveGenie is a full-stack luxury car discovery platform built to help users browse, filter, compare, and evaluate premium vehicles. It combines a polished React marketplace interface with an Express and MongoDB backend for real car inventory management.

The platform focuses on helping users make better car decisions through category browsing, detailed specifications, comparison tools, EMI calculation, persistent wishlists, and an explainable DriveGenie Match score.

---

## ✨ Key Features

### Car Discovery

- Browse premium cars by body type: SUV, Sedan, Coupe, and Electric
- Dedicated category pages with vehicle listings
- Search cars instantly by name
- Filter vehicles by category, fuel type, and budget
- Sort listings by featured status or price
- View detailed specifications for each car
- Explore similar cars from the same category

### DriveGenie Match

- Interactive car suitability score based on user preferences
- Supports use cases such as daily commute, family travel, weekend performance, and premium presence
- Considers priorities including performance, comfort, space, and sustainability
- Displays an explainable percentage score with reasons behind the recommendation

### User Experience

- Premium responsive dark and light theme
- Auto-changing luxury-car hero carousel
- Sticky responsive navigation bar
- Live clock in the navigation bar
- Persistent theme preference using Local Storage
- Personal wishlist with persistent saved cars
- Recently viewed cars section
- Compare up to two cars side by side
- Copy car details directly to the clipboard
- Trending luxury cars section
- Smooth back-to-top button

### Financial Tools

- EMI calculator with:
  - Car price
  - Down payment
  - Interest rate
  - Loan duration
  - Monthly EMI
  - Total interest
  - Total repayment

### Backend and Database

- REST API built with Node.js and Express.js
- MongoDB Atlas database integration using Mongoose
- Seed script to populate initial car inventory
- API supports car listing, single-car lookup, creation, updating, deletion, filtering, and sorting
- Featured Cars section loads vehicle data from the backend API

---

## 🛠️ Tech Stack

### Frontend

- React.js
- Vite
- React Router DOM
- JavaScript (ES6+)
- CSS3
- React Icons
- Browser Local Storage
- Clipboard API

### Backend

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- CORS
- dotenv
- nodemon

---

## 📂 Project Structure

```text
drivegenie/
│
├── frontend/
│   ├── .env
│   ├── src/
│   │   ├── components/
│   │   │   ├── BackToTop.jsx
│   │   │   ├── Calculator.jsx
│   │   │   ├── CarCollections.jsx
│   │   │   ├── CarComparison.jsx
│   │   │   ├── CarDetails.jsx
│   │   │   ├── CarFitAssistant.jsx
│   │   │   ├── CategoryExplorer.jsx
│   │   │   ├── FeaturedCars.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── Hero.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── Recommendation.jsx
│   │   │   └── TrendingCars.jsx
│   │   ├── data/
│   │   │   └── cars.js
│   │   ├── hooks/
│   │   │   └── useLocalStorage.js
│   │   ├── pages/
│   │   │   ├── CategoryPage.jsx
│   │   │   └── Home.jsx
│   │   ├── services/
│   │   │   └── carService.js
│   │   ├── App.css
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   └── package.json
│
├── backend/
│   ├── .env
│   ├── .gitignore
│   ├── package.json
│   └── src/
│       ├── app.js
│       ├── server.js
│       ├── seedCars.js
│       ├── config/
│       │   └── db.js
│       ├── controllers/
│       │   └── carController.js
│       ├── data/
│       │   └── seedCars.js
│       ├── models/
│       │   └── Car.js
│       └── routes/
│           └── carRoutes.js
│
└── README.md

## 🚀 Run Locally

Open the local URL shown in the terminal, usually:

```text
http://localhost:5173
```

## 🔮 Future Improvements

- Backend API using Node.js and Express
- MongoDB database for car listings and user data
- User login and personal profiles
- Persistent cloud-based wishlist
- Advanced filters for brand, budget, fuel type, and seating capacity
- Real AI recommendation engine
- Dealer dashboard for adding and managing listings
- Deployment with a live production URL

## 👤 Author

**Mayuresh Parbat**
