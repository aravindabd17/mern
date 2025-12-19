import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import AuthProvider from './context/AuthContext.jsx';
import { ToastContainer } from 'react-toastify';

import '../src/assets/vendors/simple-line-icons/css/simple-line-icons.css';
import '../src/assets/vendors/flag-icon-css/css/flag-icons.min.css';
import '../src/assets/vendors/css/vendor.bundle.base.css';
import '../src/assets/vendors/font-awesome/css/font-awesome.min.css';
import '../src/assets/vendors/bootstrap-datepicker/bootstrap-datepicker.min.css';
import '../src/assets/vendors/jvectormap/jquery-jvectormap.css';
import '../src/assets/vendors/daterangepicker/daterangepicker.css';
import '../src/assets/vendors/chartist/chartist.min.css';
import '../src/assets/css/vertical-light-layout/style.css';

import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
dayjs.extend(relativeTime);




createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <App />
      <ToastContainer position='top-right' autoClose={3000}/>
    </AuthProvider>
  </StrictMode>
)
