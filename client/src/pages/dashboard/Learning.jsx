import React from 'react'
import Sidebar from '../../components/Sidebar';
import { useState } from 'react';
import { useEffect } from 'react';
import API from '../../api/axios';
import { toast } from 'react-toastify';

const Learning = () => {


  return (
    <div className="container-fluid page-body-wrapper">
      <Sidebar/>
      <div className="main-panel">
          <div className="content-wrapper">
            <div className="page-header">
              <h3 className="page-title"> Learning </h3>
              <nav aria-label="breadcrumb">
                <ol className="breadcrumb">
                  <li className="breadcrumb-item"><a href="#">Home</a></li>
                  <li className="breadcrumb-item active" aria-current="page">Learning</li>
                </ol>
              </nav>
            </div>
            <div className='row'>
              
            </div>
          </div>
      </div>
    </div>
  )
}

export default Learning;
