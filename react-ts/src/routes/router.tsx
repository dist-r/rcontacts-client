import { createBrowserRouter } from "react-router";

import SignIn from "../modules/sigin/SignIn";
import SignUp from "../modules/signup/SignUp";
import Landing from "../modules/landing/Landing";
import Home from "../modules/home/Home";
import NotFoundPage from "../modules/404/NotFoundPage";
import RouteLayout from "./RouteLayout";
import ErrorPage from "../modules/Error/ErrorPage";

const isDevelop = import.meta.env.MODE === "development"

const router = createBrowserRouter([
  {
    path: "/",
    element: <RouteLayout />,
    errorElement: isDevelop ? <ErrorPage /> : <div className="flex h-screen items-center justify-center bg-gradient-to-br from-purple-100 via-white to-pink-100">
      <h1 className="text-4xl font-bold text-center">Ooops.. Terjadi Kesalahan</h1>
    </div>,
    children: [
      {
        index: true,
        element: <Landing />
      },
      {
        path: "/home",
        element: <Home />
      },
      {
        path: "/signin",
        element: <SignIn />
      },
      {
        path: "/signup",
        element: <SignUp />
      },
      {
        path: "*",
        element: <NotFoundPage />
      }
    ]
  },

])

export default router;