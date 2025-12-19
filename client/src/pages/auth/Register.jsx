import React, { useContext, useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';

const API_URL="http://127.0.0.1:5000/api/user/register";

const Register = () => {
  const [form,setForm]=useState({name:"",email:"",password:""});
  const navigate=useNavigate();
  const handleChange=(e)=>{
    setForm(prev=>(
      {...prev,[e.target.name]:e.target.value}
    ));
  }
  const handleSubmit=async(e)=>{
    try {
      e.preventDefault();
      const res=await axios.post(API_URL,form);
      navigate("/login");
    } catch (error) {
      console.log(error);
      if(error.status==401)
        console.log("Unauthorized");
    }
    
  }
  
  return (
    <div className='my-4 w-100'>
      <div className="card p-3 w-25 m-auto mt-5 pb-4">
        <h3 className='text-center pt-4'>Register</h3>
        <form>
          <div className='form-group my-3 text-start'>
            <label className=''><strong>Name</strong></label>
            <input type='text' className='form-control' value={form.name} onChange={handleChange} name='name'/>
          </div>
          <div className='form-group my-3 text-start'>
            <label className=''><strong>Email</strong></label>
            <input type='text' className='form-control' value={form.email} onChange={handleChange} name='email'/>
          </div>
          <div className='form-group mb-3 text-start'>
            <label><strong>Password</strong></label>
            <input type='password' className='form-control' value={form.password} onChange={handleChange} name='password'/>
          </div>
          <button type='button' className='btn btn-primary w-100' onClick={handleSubmit}>Login</button>
        </form>
        <Link className='d-block pt-4' style={{textAlign:"center"}} to="/login">Already Registered? Click here to Login</Link>
      </div>
    </div>
    
  )
}

export default Register;