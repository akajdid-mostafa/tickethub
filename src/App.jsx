import React from 'react'
import {
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import { useEffect } from 'react';

import DefaultLayout from './Layouts/DefaultLayout';
import AuthLayout from './Layouts/AuthLayout';

import Homepage from './Pages/Homepage';
import HowItWorks from './Pages/HowItWorks';
import DetailEvent from './Pages/DetailEvent';
import DetailOrder from './Pages/DetailOrder';
import Payment from './Pages/Payment';
import Discover from './Pages/Discover';
import About from './Pages/About';
import Faq from './Pages/Faq';
import Contact from './Pages/Contact';
import Privacy from './Pages/Privacy';
import Terms from './Pages/Terms';

// auth
import Signup from './Pages/Auth/Signup';
import Login from './Pages/Auth/Login';
import ForgotPassword from './Pages/Auth/ForgotPassword';
import RisetPassword from './Pages/Auth/RisetPassword';
import NewPassword from './Pages/Auth/NewPassword';

const App = () => {
  let location = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location])
  return (
    <Routes>
      <Route path="auth" element={<AuthLayout />}>
        <Route index element={<Signup />} />
        <Route path="signup" index element={<Signup />} />
        <Route path="login" index element={<Login />} />
        <Route path="forgot-password" index element={<ForgotPassword />} />
        <Route path="riset-password" index element={<RisetPassword />} />
        <Route path="new-password" index element={<NewPassword />} />
      </Route>
      <Route path="" element={<DefaultLayout />}>
        <Route index element={<Homepage />} />
        <Route path="how-it-works" element={<HowItWorks />} />
        <Route path="event/detail" element={<DetailEvent />} />
        <Route path="order/detail" element={<DetailOrder />} />
        <Route path="order/detail/payment" element={<Payment />} />
        <Route path="discover" element={<Discover />} />
        <Route path="about" element={<About />} />
        <Route path="faq" element={<Faq />} />
        <Route path="contact" element={<Contact />} />
        <Route path="privacy" element={<Privacy />} />
        <Route path="terms" element={<Terms />} />
      </Route>
    </Routes>
  )
}

export default App
