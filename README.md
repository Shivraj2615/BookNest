# 📚 BookNest – MERN Stack E-Commerce Bookstore

**BookNest** is a Full-Stack E-Commerce web application that provides a modern online bookstore experience. Users can browse books, explore categories, search for books, manage their shopping cart, and proceed through the checkout flow.

Built using the **MERN stack**, BookNest features role-based access, JWT authentication, RESTful APIs, and a responsive React frontend.

## 🌐 Live Demo

https://book-nest-green.vercel.app/

## ✨ Features

### 👤 User Features
- User registration and login with JWT authentication.
- Browse books by categories.
- Search and filter books.
- Add and remove books from the shopping cart.
- Checkout flow.
- Protected user routes.

### 🛠️ Admin Features
- Add new books.
- Edit and update book details.
- Delete books.
- Manage users.
- Manage orders.
- Protected admin routes.

### ⚙️ System Features
- RESTful API architecture.
- Role-based access control.
- Secure authentication using JWT.
- MongoDB database integration.
- Responsive user interface.
- Environment-based configuration.
- Website traffic and visitor analytics using Vercel Web Analytics.

## 🧰 Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, JavaScript, React Router, Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Authentication | JSON Web Token (JWT) |
| Deployment | Vercel (Frontend), Render (Backend) |
| Analytics | Vercel Web Analytics |
| Version Control | Git, GitHub |

## 🏗️ Application Architecture

BookNest follows a client-server architecture.

- **Frontend:** React application deployed on Vercel.
- **Backend:** Express.js REST API deployed on Render.
- **Database:** MongoDB Atlas for persistent data storage.
- **Analytics:** Vercel Web Analytics for tracking website traffic and page views.

The React frontend communicates with the backend through REST APIs using Axios.

## 🚀 Getting Started

Follow these steps to run BookNest locally.

### 1. Clone the Repository

```bash
git clone https://github.com/Shivraj2615/BookNest.git
cd BookNest
```

### 2. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Start the backend server:

```bash
npm run dev
```

Use the appropriate start command configured in your backend's `package.json` if `npm run dev` is unavailable.

### 3. Setup Frontend

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend directory:

```env
VITE_API_URL=http://localhost:5000
```

Start the frontend:

```bash
npm run dev
```

The application should now be accessible at the local development URL displayed by Vite.

## 📊 Analytics

BookNest integrates **Vercel Web Analytics** to monitor website usage.

The integration helps track:
- Website visitors.
- Page views.
- Traffic trends.
- Popular pages.

Analytics are available through the Vercel project dashboard.

## 🚢 Deployment

| Component | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Database | MongoDB Atlas |


## 👨‍💻 Author

**Shivraj Jagdale**

- GitHub: [Shivraj2615](https://github.com/Shivraj2615)
- Project Repository: [BookNest](https://github.com/Shivraj2615/BookNest)

---

⭐ If you find this project interesting, consider giving it a star!