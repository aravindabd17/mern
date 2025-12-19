import React, { useContext } from 'react';
import face from '../assets/images/faces/face8.jpg';
import { AuthContext } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const Sidebar = () => {
  const {user,logout}=useContext(AuthContext);
  return (
    <>
        <nav className="sidebar sidebar-offcanvas" id="sidebar">
            <ul className="nav minnav position-relative">
                <li className="nav-item navbar-brand-mini-wrapper">
                    <a className="nav-link navbar-brand brand-logo-mini" href="index.html"><img src="assets/images/logo-mini.svg" alt="logo" /></a>
                </li>
                <li className="nav-item nav-profile">
                    <a href="#" className="nav-link">
                    <div className="profile-image">
                        <img className="img-xs rounded-circle" src={`${import.meta.env.VITE_API_URL}/uploads/${user.picture}`} style={{objectFit: "cover"}} alt="profile image"/>
                        <div className="dot-indicator bg-success"></div>
                    </div>
                    <div className="text-wrapper">
                        <p className="profile-name">{user.name}</p>
                        <p className="designation">{user.role}</p>
                    </div>
                    <div className="icon-container">
                        <i className="icon-bubbles"></i>
                        <div className="dot-indicator bg-danger"></div>
                    </div>
                    </a>
                </li>
                <li className="nav-item nav-category">
                    <span className="nav-link">Dashboard</span>
                </li>
                <li className="nav-item">
                    <Link to="/profile" className="nav-link">
                        <span className="menu-title">Profile</span>
                        <i className="icon-screen-desktop menu-icon"></i>
                    </Link>
                </li>
                <li className="nav-item">
                    <Link className="nav-link" to="/tasks">
                        <span className="menu-title">Tasks</span>
                        <i className="icon-globe menu-icon"></i>
                    </Link>
                </li>
                <li className="nav-item">
                    <Link to="/notes" className="nav-link">
                        <span className="menu-title">Notes</span>
                        <i className="icon-chart menu-icon"></i>
                    </Link>
                </li>
                <li className="nav-item">
                    <a className="nav-link" href="index.html">
                        <span className="menu-title">Learning</span>
                        <i className="icon-grid menu-icon"></i>
                    </a>
                </li>
                <li className="nav-item position-absolute bottom-0 left-0 w-100">
                    <a className="nav-link" style={{cursor:"pointer"}} onClick={()=>logout()}>
                        <span className="menu-title">Logout</span>
                        <i className="icon-disc menu-icon"></i>
                    </a>
                </li>
            </ul>
        </nav>
    </>
    
  )
}

export default Sidebar