import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./Layouts/Layout.jsx";
import Error from "./Error/Error.jsx";
import Home from "./components/Home.jsx";
import Login from "./components/Login.jsx";
import Signup from "./components/Signup.jsx";
import { Toaster } from "sonner";
import VerifyEmail from "./components/VerifyEmail.jsx";
import Verify from "./components/Verify.jsx";
import ProtectedRoutes from "./components/ProtectedRoutes.jsx";
import ForgotPassword from "./components/ForgotPassword.jsx";
import VerifyOTP from "./components/VerifyOTP.jsx";
import ChangePassword from "./components/ChangePassword.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <ProtectedRoutes><Layout /></ProtectedRoutes>,
    errorElement: <Error />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/login", element: <Login /> },
      { path: "/verify", element: <VerifyEmail /> },
      { path: "/verify/:token", element: <Verify /> },
      { path: "/signup", element: <Signup /> },
      { path: "/forgot-password", element: <ForgotPassword /> },
      { path: "/verify-otp/:email", element: <VerifyOTP /> },
      { path: "/change-password/:email", element: <ChangePassword /> },
    ],
  },
]);

const App = () => {
  return (
    <>
      <RouterProvider router={router} />
      <Toaster richColors position="bottom-right" />
    </>
  );
};

export default App;
