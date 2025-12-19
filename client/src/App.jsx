import { useContext, useState } from 'react'
import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Protectedroute from './components/Protectedroute';
import Navbar from './components/Navbar';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import Dashboard from './pages/dashboard/Dashboard';
import { AuthContext } from './context/AuthContext';
import Profile from './pages/dashboard/Profile';
import Expensive from './pages/test/expensive';
import Parent from './pages/test/Parent';
import HOCComp from './pages/test/HOCComp';
import CusHook from './pages/test/CusHook';
import Tasks from './pages/dashboard/Tasks';
import Notes from './pages/dashboard/Notes';
function App() {
  const {user}=useContext(AuthContext);
  return (
    <BrowserRouter>
      <Routes>  
        <Route path='/login' element={<Login/>}/>
        <Route path='/register' element={<Register/>}/>
        <Route path='/test' element={<Parent/>}/>
        <Route path='/hoc' element={<HOCComp/>}/>
        <Route path='/customhook' element={<CusHook/>}/>
        <Route element={<Protectedroute />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/tasks" element={<Tasks />} />
          <Route path="/notes" element={<Notes />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
