# 📚 Library Management System

A full-stack-style Library Management web app built with **React**, **Vite**, **Redux Toolkit**, and **JSON Server** as a mock REST API.

## ✨ Features

### 🔓 Public
- Browse all books with **search** (by title / author) and **category filter**
- View detailed book information

### 👨‍🎓 Student
- Register and Login
- Borrow available books
- Return borrowed books
- View all your borrowing history with dates
- Save/remove favorite books (persisted via Redux + localStorage)

### 🛠️ Admin
- Add, edit, and delete books
- View dashboard stats (total / available / borrowed)
- View all active borrowings and mark books as returned
- View complete return history

## 🗂️ Project Structure

```
src/
├── app/           # Redux store + redux-persist config
├── assets/        # Static images
├── components/    # Navbar, BookCard, ProtectedRoute
├── context/       # AuthContext (login / logout)
├── features/
│   └── favorites/ # favoritesSlice (Redux)
├── pages/         # All page components
│   ├── Home.jsx
│   ├── Books.jsx
│   ├── BookDetails.jsx
│   ├── AddBook.jsx
│   ├── EditBook.jsx
│   ├── Login.jsx
│   ├── Register.jsx
│   ├── AdminDashboard.jsx
│   ├── StudentDashboard.jsx
│   ├── MyBorrowings.jsx
│   ├── Favorites.jsx
│   └── NotFound.jsx
├── services/
│   └── api.js     # Axios instance (baseURL: localhost:3000)
├── App.jsx
├── main.jsx
└── index.css
```

## 🚀 Getting Started

### Prerequisites
- Node.js ≥ 18

### Installation

```bash
cd library-management
npm install
```

### Running the App

You need **two terminals**:

**Terminal 1 — JSON Server (backend):**
```bash
npm run server
```
Starts the mock API at `http://localhost:3000`

**Terminal 2 — React Dev Server (frontend):**
```bash
npm run dev
```
Opens the app at `http://localhost:5173`

## 🔑 Default Accounts

| Role    | Email               | Password |
|---------|---------------------|----------|
| Student | student1@gmail.com  | @123     |
| Admin   | admin1@gmail.com    | @123     |

You can also register a new student account from the Register page.

## 🛠️ Tech Stack

| Layer     | Technology                        |
|-----------|-----------------------------------|
| Frontend  | React 19, React Router v7         |
| State     | Redux Toolkit, redux-persist       |
| HTTP      | Axios                             |
| Backend   | JSON Server (mock REST API)       |
| Build     | Vite 8                            |
| Styling   | Plain CSS (index.css)             |
