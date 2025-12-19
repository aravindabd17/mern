import React, { useContext, useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { AuthContext } from '../../context/AuthContext';

const API_URL="http://127.0.0.1:5000/api/user/login";

const Login = () => {
  const [form,setForm]=useState({email:"",password:""});
  const navigate=useNavigate();
  const {login}=useContext(AuthContext);
  const handleChange=(e)=>{
    setForm(prev=>(
      {...prev,[e.target.name]:e.target.value}
    ));
  }
  const handleSubmit=async(e)=>{
    try {
      e.preventDefault();
      const res=await axios.post(API_URL,form);
      login(res.data.user,res.data.token);
      toast.success("Login Successfully",{
        theme: "colored",
      });
      navigate("/");
    } catch (error) {
      if(error.response)
        toast.error(error.response.data.message);
      else 
        toast.error(error.message);
    }
  }
  
  return (
    <div className='container my-4 w-25'>
      <div className="card p-3 m-auto mt-5 pb-4">
        <div className="card-body">
          <h4 className="card-title pb-3 text-center">Login</h4>
          <form className="forms-sample">
            <div className="form-group mb-4">
              <label htmlFor="exampleInputEmail1">Email address</label>
              <input type="email" className="form-control" name='email' value={form.email} onChange={handleChange} placeholder="Email"/>
            </div>
            <div className="form-group mb-4">
              <label htmlFor="exampleInputPassword1">Password</label>
              <input type="password" className="form-control" value={form.password} onChange={handleChange} name='password'/>
            </div>
            <button type="button" className="btn btn-primary me-2 w-100" onClick={handleSubmit}>Login</button>
          </form>
        </div>
        <Link className='d-block ' style={{textAlign:'center'}} to="/register">New User? Click here to register.</Link>
      </div>

    </div>
  )
}

export default Login;