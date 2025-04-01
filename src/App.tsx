import React from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import DelayedModal from './ui/DelayedModal'
import Header from './components/header/Header'
import { AppRoutes } from './config/AppRoutes'
import Footer from './components/footer/Footer'
import "react-toastify/ReactToastify.css"
import Login from './components/auth/login/Login'
import Register from './components/auth/login/Register'

const App: React.FC = () => {

  const location = useLocation();
  const showHeaderFooter = location.pathname !== "/daxil-ol" && location.pathname !== "/qeydiyyat";

  return (
    <main className='app'>
      <Routes>
        <Route path='/daxil-ol' element={<Login />} />
        <Route path='/qeydiyyat' element={<Register />} />
      </Routes>
      <DelayedModal />
      <ToastContainer style={{ zIndex: 10000000 }} autoClose={1500} />
      {showHeaderFooter && <Header />}
      <Routes>
        {AppRoutes.map((route: AppRoutes) => (
          <Route path={route.route} key={route.id} element={route.component} />
        ))}
      </Routes>
      {showHeaderFooter && <Footer />}
    </main>
  )
}

export default App