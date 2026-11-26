
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Components
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

// Pages
import Home            from "./pages/Home";
import Books           from "./pages/Books";
import BookDetails     from "./pages/BookDetails";
import AddBook         from "./pages/AddBook";
import EditBook        from "./pages/EditBook";
import Register        from "./pages/Register";
import Login           from "./pages/Login";
import AdminDashboard  from "./pages/AdminDashboard";
import StudentDashboard from "./pages/StudentDashboard";
import MyBorrowings    from "./pages/MyBorrowings";
import Favorites       from "./pages/Favorites";
import ManageUsers     from "./pages/ManageUsers";
import ForgotPassword  from "./pages/ForgotPassword";
import NotFound        from "./pages/NotFound";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        {/* Public Routes */}
        <Route path="/"          element={<Home />} />
        <Route path="/books"     element={<Books />} />
        <Route path="/books/:id" element={<BookDetails />} />
        <Route path="/register"  element={<Register />} />
        <Route path="/login"     element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* Admin Protected Routes */}
        <Route
          path="/admin-dashboard"
          element={
            <ProtectedRoute allowedRole="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/add-book"
          element={
            <ProtectedRoute allowedRole="admin">
              <AddBook />
            </ProtectedRoute>
          }
        />
        <Route
          path="/edit-book/:id"
          element={
            <ProtectedRoute allowedRole="admin">
              <EditBook />
            </ProtectedRoute>
          }
        />
        <Route
          path="/manage-users"
          element={
            <ProtectedRoute allowedRole="admin">
              <ManageUsers />
            </ProtectedRoute>
          }
        />

        {/* Student Protected Routes */}
        <Route
          path="/student-dashboard"
          element={
            <ProtectedRoute allowedRole="student">
              <StudentDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/my-borrowings"
          element={
            <ProtectedRoute allowedRole="student">
              <MyBorrowings />
            </ProtectedRoute>
          }
        />

        {/* Shared Protected Route */}
        <Route
          path="/favorites"
          element={
            <ProtectedRoute>
              <Favorites />
            </ProtectedRoute>
          }
        />

        {/* 404 Fallback */}
        <Route path="/404" element={<NotFound />} />
        <Route path="*"    element={<Navigate to="/404" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
