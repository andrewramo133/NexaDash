import { createBrowserRouter, Navigate } from "react-router-dom";
import LoginPage from "../../features/auth/pages/LoginPage";
import DashboardPage from "../../features/dashboard/pages/DashboardPage";
import UsersPage from "../../features/users/pages/UsersPage";
import ProductsPage from "../../features/products/pages/ProductsPage";
import DashboardLayout from "../../layouts/DashboardLayout";

export const router = createBrowserRouter([
  { path: "/login", element: <LoginPage /> },
  {
    element: <DashboardLayout />,
    children: [
      { path: "/", element: <Navigate to={"/dashboard"} replace /> },
      { path: "/dashboard", element: <DashboardPage /> },
      { path: "/users", element: <UsersPage /> },
      { path: "/products", element: <ProductsPage /> },
    ],
  },
]);
