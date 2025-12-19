import React, { useContext, useEffect, useRef, useState } from 'react';
import Sidebar from '../../components/Sidebar';
import Footer from './Footer';
import axios from 'axios';
import API from '../../api/axios';
import { AuthContext } from '../../context/AuthContext';
import dayjs from 'dayjs';
import { toast } from 'react-toastify';

const Base_url="http://localhost:5173/"

const Profile = () => {
  const [posts,setPosts]=useState([]);
  const {user,updateUser}=useContext(AuthContext);
  const [postData,setPostData]=useState({title:"",description:""});
  const [postImage,setPostImage]=useState(null);
  const [editPost,setEditPost]=useState(null);
  const [editImage,setEditImage]=useState(null);
  const [showEdit,setShowEdit]=useState(false);
  const [file,setFile]=useState(null);
  const [loading,setLoading]=useState(false);
  const [resumeUrl,setResumeUrl]=useState(null);

  const fileRef=useRef(null);
  const picRef=useRef(null);

  const handleEdit=(post)=>{
    setEditPost({
      id:post._id,
      title:post.title,
      image:post.image,
      description:post.description,
    });
    setShowEdit(true);
  }
  useEffect(()=>{
    fetchPosts();
    getResume();
  },[]);
  const fetchPosts=async()=>{
    const res=await API.get("/post");
    setPosts(res.data.allpost);
  }
  const getResume=async()=>{
    try {
      const res=await API.get("/resume/me");
      setResumeUrl(res.data.name);
    } catch (error) {
      console.log(error);
    }
    
  }

  const onChangeHandler=(e)=>{
    setPostData(prev=>({...prev,[e.target.name]:e.target.value}));
  }
  const handleSubmit=async(e)=>{
    e.preventDefault();
    const formdata=new FormData();
    formdata.append("title",postData.title);
    formdata.append("description",postData.description);
    formdata.append("image",postImage);
    try {
      const res=await API.post("/post/create",formdata,{
        headers:{
          "contentType":"multipart/form-data"
        }
      });
      setPosts(prev=>[{title:res.data.newpost.title,description:res.data.newpost.description,image:res.data.newpost.image},...prev]);
      setPostData({title:"",description:""});
      setPostImage(null);
    } catch (error) {
      toast.error(error.message);
    }
  }

  const handleUpdate=async(post)=>{
    console.log("post:",post);
    const formdata=new FormData();
    formdata.append("title",editPost.title);
    formdata.append("description",editPost.description);
    if(editPost.image)
      formdata.append("image",editImage);
    try {
      const updatePost=await API.put(`/post/${post.id}`,formdata,{
        headers:{
          "Content-Type":"multipart/form-data"
        }
      });
      
      setPosts(postData=>postData.map(post=>post._id===updatePost.data._id?updatePost.data:post));
      setEditPost(null);
      setEditImage(null);
      setShowEdit(false);
    } catch (error) {
      toast.error(error.message);
    }
  }

  const handleDelete=async(id)=>{
    try {
      await API.delete(`/post/${id}`);
      setPosts(post=>post.filter(p=>p._id!==id));
    } catch (error) {
      console.log(error);
    }
    
  }

  const editChangeHandler=(e)=>{
    setEditPost(prev=>({...prev,[e.target.name]:e.target.value}));
  }

  const handleDrop=(e)=>{
    e.preventDefault();
    setFile(e.dataTransfer.files[0]);
  }

  const handleUpload=async(e)=>{
    e.preventDefault();
    setLoading(true);
    const formdata=new FormData();
    formdata.append("resume",file);
    try {
      await API.post("/resume/upload",formdata,{
        headers:{
          'Content-Type':'multipart/form-data'
        }
      });
      toast.success("File uploaded successfully");
      setFile(null);
      setLoading(false);
    } catch (error) {
      console.log(error);
    }
  }

  const changePicture=async(e)=>{
    e.preventDefault();
    const formdata=new FormData();
    formdata.append("picture",e.target.files[0]);
    const user=await API.post("/user/changepicture",formdata,{
      headers:{
        'Content-Type':"multipart/form-data"
      }
    });
    updateUser(user.data);
  }

  return (
    
    <div className="container-fluid page-body-wrapper">
      {
        showEdit && (
          <div className='popup-bg'>
            <div className='popup-body position-relative'>
              <h3 className='pb-3'>Edit Post</h3>
              <button className='btn btn-primary btn-sm position-absolute end-0 top-0 mt-3 me-3' type='button' onClick={()=>setShowEdit(false)}>&times;</button>
              <form encType='multipart/form-data'>
                <div className='form-group'>
                  <label>Title</label>
                  <input type='text' className='form-control' name='title' required value={editPost.title} onChange={editChangeHandler}/>
                </div>
                <div className='form-group'>
                  <label>Description</label>
                  <textarea name='description' className='form-control' required rows="4" value={editPost.description} onChange={editChangeHandler}/>
                </div>
                {editPost.image && (
                  <div className='form-group'>
                    <img src={`${import.meta.env.VITE_API_URL}/uploads/${editPost.image}`} alt={editPost.title} width="200"/>
                  </div>
                )}
                <div className='form-group'>
                  <label>Image</label>
                  <input type='file' className='form-control' name='image' onChange={e=>setEditImage(e.target.files[0])}/>
                </div>
                <button className='btn btn-primary me-2' type='button' onClick={()=>handleUpdate(editPost)}>Update</button>
                <button className='btn btn-danger' type='button' onClick={()=>setShowEdit(false)}>Close</button>
              </form>
            </div>
          </div>
        )
      }
      <Sidebar/>
       <div className="main-panel">
          <div className="content-wrapper">
            <div className="page-header">
              <h3 className="page-title"> Profile </h3>
              <nav aria-label="breadcrumb">
                <ol className="breadcrumb">
                  <li className="breadcrumb-item"><a href="#">Home</a></li>
                  <li className="breadcrumb-item active" aria-current="page">Profile</li>
                </ol>
              </nav>
            </div>
            <div className="row">
              <div className="col-12">
                <div className="card">
                  <div className="card-body">
                    <div className="row">
                      <div className="col-lg-4">
                        <div className="border-bottom text-center pb-4">
                          <img src={`${import.meta.env.VITE_API_URL}/uploads/${user.picture}`} style={{objectFit: "cover"}} alt="profile" className="img-lg rounded-circle mb-3"/>
                          <div className='position-absolute' style={{top:"30px",left:"240px",width:"10px"}}>
                            <i className='icon-pencil' role='button' onClick={()=>picRef.current.click()}></i>
                            <input type='file' ref={picRef} hidden name='profile' onChange={changePicture}/>
                          </div>
                          <p>Senior Web Developer with 6+ Years of Experience in Building Scalable Web Applications</p>
                          {/* <div className="d-flex justify-content-between">
                            <button className="btn btn-success">Hire Me</button>
                            <button className="btn btn-success">Follow</button>
                          </div> */}
                        </div>
                        <div className="border-bottom py-4">
                          <p>Skills</p>
                          <div>
                            <label className="badge badge-outline-dark mb-2">Node JS</label>
                            <label className="badge badge-outline-dark mb-2">React JS</label>
                            <label className="badge badge-outline-dark mb-2">Express JS</label>
                            <label className="badge badge-outline-dark mb-2">MongoDB</label>
                            <label className="badge badge-outline-dark mb-2">Laravel</label>
                            <label className="badge badge-outline-dark mb-2">Codeigniter</label>
                            <label className="badge badge-outline-dark mb-2">PHP</label>
                            <label className="badge badge-outline-dark mb-2">MYSQL</label>
                            <label className="badge badge-outline-dark mb-2">Bootstrap</label>
                            <label className="badge badge-outline-dark mb-2">jQuery</label>
                            <label className="badge badge-outline-dark mb-2">Javascript</label>
                            <label className="badge badge-outline-dark mb-2">CSS</label>
                            <label className="badge badge-outline-dark mb-2">HTML</label>
                          </div>
                        </div>
                        <div className="py-4">
                          <p className="clearfix">
                            <span className="float-start"> Status </span>
                            <span className="float-end text-muted"> Active </span>
                          </p>
                          <p className="clearfix">
                            <span className="float-start"> Phone </span>
                            <span className="float-end text-muted"> 7892693913 </span>
                          </p>
                          <p className="clearfix">
                            <span className="float-start"> Mail </span>
                            <span className="float-end text-muted"> aravindbr94@gmail.com </span>
                          </p>
                          <p className="clearfix">
                            <span className="float-start"> Facebook </span>
                            <span className="float-end text-muted">
                              <a href="https://www.facebook.com/Aravindabd17" target='_blank'>aravindabd17</a>
                            </span>
                          </p>
                          <p className="clearfix">
                            <span className="float-start"> Instagram </span>
                            <span className="float-end text-muted">
                              <a href="https://www.instagram.com/aravind_abd17/" target='_blank'>@aravind_abd17</a>
                            </span>
                          </p>
                        </div>
                        <button className="btn btn-primary btn-block">Preview</button>
                      </div>
                      <div className="col-lg-8">
                        <div className="d-flex justify-content-between">
                          <div>
                            <h3>Aravind Kumar R</h3>
                            <div className="d-flex align-items-center">
                              <h5 className="mb-0 me-2 text-muted">India</h5>
                              <div className="br-wrapper br-theme-css-stars"><select id="profile-rating" name="rating" autoComplete="off" style={{display:"none"}}>
                                <option value="1">1</option>
                                <option value="2">2</option>
                                <option value="3">3</option>
                                <option value="4">4</option>
                                <option value="5">5</option>
                              </select><div className="br-widget"><a href="#" data-rating-value="1" data-rating-text="1" className="br-selected br-current"></a><a href="#" data-rating-value="2" data-rating-text="2"></a><a href="#" data-rating-value="3" data-rating-text="3"></a><a href="#" data-rating-value="4" data-rating-text="4"></a><a href="#" data-rating-value="5" data-rating-text="5"></a></div></div>
                            </div>
                          </div>
                          <div>
                            <button className="btn btn-outline-secondary btn-icon">
                              <i className="icon-call-out"></i>
                            </button>
                            <button className="btn btn-primary">Request</button>
                          </div>
                        </div>
                        <div className="mt-4 py-2 border-top border-bottom">
                          <ul className="nav nav-pills profile-navbar">
                            <li className="nav-item">
                              <a className="nav-link" role='button' data-bs-toggle="pill" data-bs-target="#info-section">
                                <i className="icon-user"></i> Info </a>
                            </li>
                            <li className="nav-item">
                              <a className="nav-link active" role='button' data-bs-toggle="pill" data-bs-target="#profile-feed">
                                <i className="icon-feed"></i> Feed </a>
                            </li>
                            <li className="nav-item">
                              <a className="nav-link" role='button' data-bs-toggle="pill" data-bs-target="#agenda">
                                <i className="icon-calendar"></i> My Profile </a>
                            </li>
                            <li className="nav-item">
                              <a className="nav-link cursor-pointer" role="button" data-bs-toggle="pill" data-bs-target="#resume-section">
                                <i className="icon-paper-clip"></i> Resume </a>
                            </li>
                          </ul>
                          <div className='tab-content'>
                            <div className="tab-pane fade show active" id='profile-feed'>
                              <h3 className='text-success'>Posts</h3>
                              {
                                posts.map(post=>(
                                  <div className="d-flex align-items-start profile-feed-item position-relative" key={post._id}>
                                    <div className='position-absolute top-0 end-0 d-flex gap-2'>
                                      <button type='button' className='border' onClick={()=>handleEdit(post)}><i className='icon-pencil'></i></button>
                                      <button type='button' className='border' onClick={()=>handleDelete(post._id)}><i className='icon-trash'></i></button>
                                    </div>
                                    <img src={`${import.meta.env.VITE_API_URL}/uploads/${user.picture}`} alt="profile" style={{objectFit:"cover"}} className="img-sm rounded-circle"/>
                                    <div className="ms-4">
                                      <h6> {user.name} <small className="ms-4 text-muted"><i className="icon-clock me-1"></i>{dayjs(post.createdAt).fromNow()}</small>
                                      </h6>
                                      <img className='py-2' src={`${import.meta.env.VITE_API_URL}/uploads/${post.image}`} alt={post.title} width="400"/>
                                      <p className='my-2'>{post.description}</p>
                                      <p className="small text-muted mt-2 mb-0">
                                        <span>
                                          <i className="icon-star me-1"></i>4 </span>
                                        <span className="ms-2">
                                          <i className="icon-speech me-1"></i>11 </span>
                                        <span className="ms-2">
                                          <i className="icon-action-undo"></i>
                                        </span>
                                      </p>
                                    </div>
                                  </div>
                                ))
                              }
                            </div>
                            <div className='tab-pane fade' id='agenda'>
                              <h3>My Profile</h3>
                              
                            </div>
                            <div className='tab-pane fade' id='info-section'>
                              <h3 className='text-center'>Create Post</h3>
                              <form method="post" encType='multipart/form-data' onSubmit={handleSubmit}>
                                <div className='form-group'>
                                  <label>Title</label>
                                  <input type='text' name="title" className="form-control" required value={postData.title} onChange={onChangeHandler} placeholder='title'/>
                                </div>
                                <div className='form-group'>
                                  <label>Description</label>
                                  <textarea name='description' className='form-control' required value={postData.description} onChange={onChangeHandler} placeholder='description'/>
                                </div>
                                <div className='form-group'>
                                  <label>Image</label>
                                  <input type='file' name="image" className='form-control' onChange={e=>setPostImage(e.target.files[0])}/>
                                </div>
                                <button type='submit' className='btn btn-primary'>Create</button>
                              </form>
                            </div>
                            <div className='tab-pane fade' id='resume-section'>
                              <h3 className='text-muted'>Resume</h3>
                              {resumeUrl ? (
                                <a 
                                  href={`${import.meta.env.VITE_API_URL}/uploads/${resumeUrl}`}
                                  download
                                  target='_blank'
                                  className='text-primary d-block my-3'
                                >
                                  Download Resume
                                </a>
                              ):<p className='text-center'>No Resume Found</p>}
                              <div 
                                onClick={()=>fileRef.current.click()}
                                onDragOver={e=>e.preventDefault()}
                                onDrop={handleDrop}
                                style={{
                                  width:"100%",
                                  height:"200px",
                                  border:"1px solid #ccc",
                                  borderRadius:"6px",
                                  display:'flex',
                                  alignItems:"center",
                                  justifyContent:"center",
                                  position:"relative"
                                }}
                              >
                                {loading?<p>Loading....</p>:(
                                  file?<span>{file.name}</span>:(
                                    <p>Click or Drop the file</p>
                                  )
                                )}
                                
                                <input 
                                  ref={fileRef}
                                  type='file' 
                                  name='resume' 
                                  className='form-control mt-3' 
                                  hidden
                                  onChange={e=>setFile(e.target.files[0])}
                                />

                              </div>
                              <button type='button' className='btn btn-primary mt-3 float-end' onClick={handleUpload}>{loading?"Uploading...":"Upload"}</button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <Footer/>
        </div>
    </div>
  )
}

export default Profile;
