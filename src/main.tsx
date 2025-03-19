import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import "./styles/global.scss"
import { AppRoutes } from './config/AppRoutes.tsx'
import Header from './components/header/Header.tsx'
import { Provider } from 'react-redux';
import { store } from './store/store.ts'
import Footer from './components/footer/Footer.tsx'
import { ToastContainer } from 'react-toastify';
import "react-toastify/ReactToastify.css"
import DelayedModal from './ui/DelayedModal.tsx'
import "./styles/responsive.scss"

createRoot(document.getElementById('root')!).render(
  <Provider store={store}>
    <BrowserRouter>
      <DelayedModal />
      <ToastContainer style={{ zIndex: 10000000 }} autoClose={1500} />
      <Header />
      <Routes>
        {AppRoutes.map((route: AppRoutes) => (
          <Route path={route.route} key={route.id} element={route.component} />
        ))}
      </Routes>
      <Footer />
    </BrowserRouter>
  </Provider>
)
