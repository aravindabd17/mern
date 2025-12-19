import React from 'react'
import Sidebar from '../../components/Sidebar';
import { useState } from 'react';
import { useEffect } from 'react';
import API from '../../api/axios';
import { toast } from 'react-toastify';
import dayjs from 'dayjs';

const Notes = () => {
  const [notes,setNotes]=useState([]);
  const [page,setPage]=useState(1);
  const [form,setForm]=useState({id:"",title:"",description:""});
  const [totalCount,setTotalCount]=useState(1);
  const [search,setSearch]=useState("");

  const [editable,setEditable]=useState(false);

  const handleChange=(e)=>{
    setForm({...form,[e.target.name]:e.target.value});
  }

  const handleSubmit=async(e)=>{
    e.preventDefault();
    if(editable)
    {
      const newNotes=await API.put(`/notes/${form.id}`,form);
      toast.success("Noted Updated Successfully");
      setNotes(notes.map(n=>n._id===form.id?newNotes.data:n));
      setForm({
        id:"",
        title:"",
        description:""
      });
      setEditable(false);
    }
    else 
    {
      const newNotes=await API.post('/notes/create',form);
      toast.success("Noted added Successfully");
      setNotes([newNotes.data,...notes]);
    }
  }

  useEffect(()=>{
    fetchNotes()
  },[page,search]);

  const fetchNotes=async()=>{
    const allNotes=await API.get(`/notes/?page=${page}&&search=${search}`);
    setNotes(allNotes.data.allNotes);
    setTotalCount(allNotes.data.totalCount);
  }

  const handleEdit=(note)=>{
    setForm({
      id:note._id,
      title:note.title,
      description:note.description
    });
    setEditable(true);
  }

  const handleDelete=async(id)=>{
    console.log("id:"+id);
    await API.delete(`/notes/${id}`);
    setNotes(notes.filter(n=>n._id!=id));
    toast.success("Notes deleted Successfully");
  }

  return (
    <div className="container-fluid page-body-wrapper">
      <Sidebar/>
      <div className="main-panel">
          <div className="content-wrapper">
            <div className="page-header">
              <h3 className="page-title"> Notes </h3>
              <nav aria-label="breadcrumb">
                <ol className="breadcrumb">
                  <li className="breadcrumb-item"><a href="#">Home</a></li>
                  <li className="breadcrumb-item active" aria-current="page">Notes</li>
                </ol>
              </nav>
            </div>
            <div className='row'>
              <form>
                <div className='form-group'>
                  <label>Title</label>
                  <input type='text' name='title' value={form.title} onChange={handleChange} className='form-control'/>
                </div>
                <div className='form-group'>
                  <label>Description</label>
                  <textarea name='description' value={form.description} onChange={handleChange} className='form-control'/>
                </div>
                <button type='button' className='btn btn-primary' onClick={handleSubmit}>{editable?"Update":"Submit"}</button>
              </form>
              <input type='text' className='form-control mt-4 w:50' onChange={e=>setSearch(e.target.value)} placeholder='Search...'/>
              <table className='table table-bordered mt-4'>
                <thead>
                  <tr>
                    <th className='p-3'>Id</th>
                    <th>Title</th>
                    <th>Description</th>
                    <th>CreatedAt</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>

                  {
                    notes.length<1?<h4 className='text-center my-4'>Notes not Found</h4>:notes.map((note,index)=>(
                      <tr>
                        <td>{index+1}</td>
                        <td>{note.title}</td>
                        <td>{note.description}</td>
                        <td>{dayjs(note.createdAt).fromNow()}</td>
                        <td>
                          <button type='button' className='btn btn-danger me-2' onClick={()=>handleEdit(note)}>Edit</button>
                          <button type='button' className='btn btn-warning' onClick={()=>handleDelete(note._id)}>Delete</button>
                        </td>
                      </tr>
                    ))
                  }
                </tbody>
              </table>
              <div className='pagination'>
                <button
                  type='button'
                  className='btn btn-primary'
                  disabled={page==1}
                  onClick={()=>setPage(page-1)}
                >Prev</button>
                <button>{page} of {totalCount}</button>
                <button
                  type='button'
                  className='btn btn-primary'
                  disabled={page==totalCount}
                  onClick={()=>setPage(page+1)}
                >Next</button>
              </div>
            </div>
          </div>
      </div>
    </div>
  )
}

export default Notes;
