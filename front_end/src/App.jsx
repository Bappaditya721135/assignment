import Header from "./components/header/Header"
import { Outlet } from "react-router-dom"
import "react-toastify/dist/ReactToastify.css"
import React, { lazy, Suspense } from "react"

const CreateTaskModal = lazy(() => import("./components/modal/CreateTaskModal"))

const Loader = () => <div>Loading...</div>

function App() {
  return (
    <>
      <Header />
      <Outlet />
      <Suspense fallback={<Loader />}>
        <CreateTaskModal />
      </Suspense>
    </>
  )
}

export default App
