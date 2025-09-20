import { createBrowserRouter } from "react-router-dom";
import React, { lazy, Suspense } from "react";
import App from "./App";
import RedirectIfAuth from "./components/auth/RedirectIfAuth";
import ProtectedRoute from "./components/auth/ProtectedRoute";

const Dashboard = lazy(() => import("./components/dashboard/Dashboard"));
const Tasks = lazy(() => import("./components/tasks/Tasks"));
const Projects = lazy(() => import("./components/projects/Projects"));
const Login = lazy(() => import("./components/auth/Login"));
const Register = lazy(() => import("./components/auth/Register"));
const TaskDetails = lazy(() => import("./components/tasks/TaskDetails"))

const Loader = () => <div>Loading...</div>;

const router = createBrowserRouter([
  {
    path: "/",
    element: <RedirectIfAuth><App /></RedirectIfAuth>,
    children: [
      {
        path: "dashboard",
        element: (
          <ProtectedRoute>
            <Suspense fallback={<Loader />}>
              <Dashboard />
            </Suspense>
          </ProtectedRoute>
        ),
      },
      {
        path: "tasks",
        element: (
          <ProtectedRoute>
            <Suspense fallback={<Loader />}>
              <Tasks />
            </Suspense>
          </ProtectedRoute>
        ),
      },
      {
        path: "task/:task_id",   // <-- new dynamic route
        element: (
          <ProtectedRoute>
            <Suspense fallback={<Loader />}>
              <TaskDetails />
            </Suspense>
          </ProtectedRoute>
        ),
      },
      {
        path: "projects",
        element: (
          <ProtectedRoute>
            <Suspense fallback={<Loader />}>
              <Projects />
            </Suspense>
          </ProtectedRoute>
        ),
      },
    ],
  },
  {
    path: "/login",
    element: (
      <RedirectIfAuth>
        <Suspense fallback={<Loader />}>
          <Login />
        </Suspense>
      </RedirectIfAuth>
    ),
  },
  {
    path: "/register",
    element: (
      <RedirectIfAuth>
        <Suspense fallback={<Loader />}>
          <Register />
        </Suspense>
      </RedirectIfAuth>
    ),
  },
]);


export default router;
