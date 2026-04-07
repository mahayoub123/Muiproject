import { createBrowserRouter } from "react-router-dom";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import SignupPage from "./pages/SignupPage";
import LoginPage from "./pages/LoginPage";
import ContactPage from "./pages/ContactPage";
export const router = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />,
  },
  {
    path: "/about",
    element: <AboutPage />,
  },

  {
    path: "/login",
    element: <LoginPage />,
  },

  {
    path: "/contact",
    element: <ContactPage />,
  },

  {
    path: "/signup",
    element: <SignupPage />,
  },
]);
