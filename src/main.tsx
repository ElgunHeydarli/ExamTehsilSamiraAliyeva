import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './styles/global.scss';
import { AppRoutes as DefinedRoutes } from './config/AppRoutes.tsx';
import Header from './components/header/Header.tsx';
import { Provider } from 'react-redux';
import { store } from './store/store.ts';
import Footer from './components/footer/Footer.tsx';
import { ToastContainer } from 'react-toastify';
import DelayedModal from './ui/DelayedModal.tsx';
import Login from './components/auth/login/Login.tsx';
import Register from './components/auth/login/Register.tsx';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import './styles/responsive.scss';
import 'react-toastify/ReactToastify.css';

const client = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 60,
      refetchOnWindowFocus: false,
    },
  },
});

createRoot(document.getElementById('root')!).render(
  <Provider store={store}>
    <QueryClientProvider client={client}>
      <BrowserRouter>
        <Header />
        <DelayedModal />
        <ToastContainer style={{ zIndex: 10000000 }} autoClose={1500} />
        <Routes>
          <Route path='/daxil-ol' element={<Login />} />
          <Route path='/qeydiyyat' element={<Register />} />
          {DefinedRoutes.map((route) => (
            <Route path={route.route} key={route.id} element={route.component} />
          ))}
        </Routes>
        <Footer />
      </BrowserRouter>
    </QueryClientProvider>
  </Provider>
);
