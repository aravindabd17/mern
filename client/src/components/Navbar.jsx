import React, { useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { toast } from 'react-toastify';


const Navbar = () => {
    const {user,logout}=useContext(AuthContext);
    const navigate=useNavigate();
    const handleLogout=()=>{
        logout();
        toast.success("Logout Successfully",{
        theme: "colored",
      });
        navigate("/login");
    }
    return (
        <nav className="navbar navbar-expand-lg bg-body-tertiary px-3">
            <div className="container">
                <Link className="navbar-brand" to="/">MERN</Link>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse d-flex justify-content-end" id="navbarNav">
                    <ul className="navbar-nav">
                        {
                            user?(
                                <>
                                    <li className="nav-item">
                                        <button type='button' onClick={handleLogout} className="nav-link">Logout</button>
                                    </li>
                                    </>
                            ):(
                                <>
                                <li className="nav-item">
                                    <Link className="nav-link" aria-current="page" to="/login">Login</Link>
                                </li>
                                <li className="nav-item">
                                    <Link className="nav-link" to="/register">Register</Link>
                                </li>
                                </>
                            )
                        }
                        
                    </ul>
                </div>
            </div>
        </nav>
    )
}

export default Navbar