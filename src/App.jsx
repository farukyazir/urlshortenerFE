
import React from "react";
import "./App.css";

import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";

import Register from "./components/Register";
import Login from "./components/Login";
import ShortenUrl from "./components/ShortenUrl";
import MyUrl from "./components/MyUrl";
import Profile from "./components/Profile";
import Setting from "./components/Setting";
import Logout from "./components/Logout";
import Layout from "./components/Layout";
import DashBoard from "./components/DashBoard";
import ForgotPassword from "./components/ForgotPassword";
import ResetPassword from "./components/ResetPassword";
import ProtectedRoute from "./components/ProtectedRoute";
import PublicRoute from "./components/PublicRoute";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const App = () => {
  const router = createBrowserRouter([
  
    {
      element: <PublicRoute />,
      children: [
        {
          path: "/",
          element: <Register />,
        },
        {
          path: "/login",
          element: <Login />,
        },
        {
          path: "/forgotpassword",
          element: <ForgotPassword />,
        },
        {
          path: "/resetpassword/:token",
          element: <ResetPassword />,
        },
      ],
    },
    {
      element: <ProtectedRoute />,
      children: [
        {
          path: "/",
          element: <Layout />,
          children: [
            {
              path: "/dashboard",
              element: <DashBoard />,
            },
            {
              path: "/shortenurl",
              element: <ShortenUrl />,
            },
            {
              path: "/myurl",
              element: <MyUrl />,
            },
            {
              path: "/profile",
              element: <Profile />,
            },
            {
              path: "/settings",
              element: <Setting />,
            },
            {
              path: "/logout",
              element: <Logout />,
            },
          ],
        },
      ],
    },
  ]);

  return (
    <div>
      <RouterProvider router={router} />
      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
};

export default App;
