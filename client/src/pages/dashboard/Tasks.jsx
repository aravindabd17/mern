import React from 'react'
import Sidebar from '../../components/Sidebar';
import { useState } from 'react';
import { useEffect } from 'react';
import API from '../../api/axios';
import { toast } from 'react-toastify';

const Tasks = () => {
  const [tasks,setTasks]=useState([]);
  const [form,setForm]=useState({_id:"",title:"",body:"",status:"pending"});
  const [editable,setEditable]=useState(false);

  const [page,setPage]=useState(1);
  const [totalPages,setTotalPages]=useState(1);

  useEffect(()=>{
    getTasks();
  },[page]);

  const getTasks=async(pageNumber=1)=>{
    const alltasks=await API.get(`/tasks/?page=${page}`);
    if(alltasks)
      setTasks(alltasks.data.posts);
    setTotalPages(alltasks.data.totalPages);
  }

  const toggleStatus=async(task)=>{
    try {
      const updatedTask=await API.put(`/tasks/${task._id}`,{
        status:task.status==="Pending"?"Completed":"Pending"
      });
      setTasks(task=>task.map(t=>t._id===updatedTask.data._id?updatedTask:t));
      toast.success("Task updated successfully");
    } catch (error) {
      toast.error(error.data.message);
    }
  }
  const deleteHandler=async(id)=>{
    try {
      const updatedTask=await API.put(`/tasks/${id}`);
      setTasks(task=>task.filter(t=>t._id!==id));
      toast.success("Task deleted successfully");
    } catch (error) {
      toast.error(error.data.message);
    }
  }

  const changeHandler=(e)=>{
    const {name,value,type,checked}=e.target
    setForm(
      {...form,
      [name]:type=="checkbox"?"completed":value});
  }
  const submitHandler=async()=>{
      if(editable)
      {
        try {
          const updatedTask=await API.put(`/tasks/${form._id}`,form);
          console.log("updated task:",updatedTask);
          setTasks(tasks.map(task=>task._id===form._id?updatedTask.data:task));
          setEditable(false);
          toast.success("Task updated successfully");
        } catch (error) {
          toast.error(error.data);
        }
      }
      else 
      {
        try {
          const newtask=await API.post("/tasks/create",form);
          setTasks([...tasks,newtask.data]);
          toast.success("Task added successfully");
        } catch (error) {
          toast.error(error.data.message);
        }
      }
  }

  const editHandler=(post)=>{
    setForm(post);
    setEditable(true);
  }

  return (
    <div className="container-fluid page-body-wrapper">
      <Sidebar/>
      <div className="main-panel">
          <div className="content-wrapper">
            <div className="page-header">
              <h3 className="page-title"> Tasks </h3>
              <nav aria-label="breadcrumb">
                <ol className="breadcrumb">
                  <li className="breadcrumb-item"><a href="#">Home</a></li>
                  <li className="breadcrumb-item active" aria-current="page">Tasks</li>
                </ol>
              </nav>
            </div>
            <div className='row'>
              <form>
                <div className='form-group'>
                  <label>Task</label>
                  <input type='text' name="title" className='form-control' value={form.title} onChange={changeHandler}/>
                </div>
                <div className='form-group'>
                  <label>Description</label>
                  <textarea name='body' className='form-control' value={form.body} onChange={changeHandler}/>
                </div>
                <div className='form-group'>
                  <label>Status</label><br/>
                  <label>
                    <input type='checkbox' className='form-control-input' name='status' checked={form.status==="completed"} onChange={changeHandler}/>
                    Completed
                  </label>
                </div>
                <button type='button' className='btn btn-primary' onClick={submitHandler}>{editable?"Update":"Submit"}</button>
              </form>
              <table className='table table-bordered mt-5'>
                <thead>
                  <tr>
                    <th>Id</th>
                    <th>Tasks</th>
                    <th>Description</th>
                    <th>Created At</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {tasks && tasks.map((t,index)=>(
                    <tr key={t._id}>
                      <td>{index+1}</td>
                      <td>{t.title}</td>
                      <td>{t.body}</td>
                      <td>{new Date(t.createdAt).toLocaleString()}</td>
                      <td className='d-flex gap-3'>
                        <button className='btn btn-warning' type='button' onClick={()=>editHandler(t)}>Edit</button>
                        <button className='btn btn-danger' type='button' onClick={()=>deleteHandler(t._id)}>Delete</button>
                      </td>
                    </tr>
                  ))}

                  <div className='d-flex align-items-center mt-3'>
                    <button 
                      type='button'
                      className='btn btn-primary btn-light me-2'
                      onClick={()=>setPage(page-1)}
                      disabled={page==1}
                    >
                      Prev
                    </button>
                    <button 
                      type='button'
                      className='align-self-center'
                    >
                      Page {page} of {totalPages}
                    </button>
                    <button 
                      type='button'
                      className='btn btn-primary btn-light ms-2'
                      onClick={()=>setPage(page+1)}
                      disabled={page==totalPages}
                    >
                      Next
                    </button>
                  </div>
                </tbody>
              </table>
              
            </div>
          </div>
      </div>
    </div>
  )
}

export default Tasks;
