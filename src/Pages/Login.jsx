import React, { useState } from 'react'
import TextField from '@mui/material/TextField';
 import Button from 'react-bootstrap/Button';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate =useNavigate()
  const [contactDetails,setContactdetails]=useState({
    email:'',
    password:''
  })
  console.log(contactDetails);

const login=()=>{
  if(contactDetails.email && contactDetails.password){
    const storedDetails =localStorage.getItem('contactDetails')
    if(storedDetails){
      const userData =JSON.parse(storedDetails)
      if(userData.email== contactDetails.email && userData.password== contactDetails.password){
        
          navigate('/profile')
        

      }else{
        alert('Invalid email or password')
      }
    }else{
      alert('No user found, please sign up first')
    }
}else{
  alert('please fill all the details')
}
}
  
  return (
    <>
      <div className="d-flex justify-content-center align-items-center vh-100" style={{ backgroundColor: '#f8f9fa' }}>
        <div className="shadow" style={{ width: '350px', maxWidth: '90%', height: '650px', backgroundColor: 'white', borderRadius: '20px' }}>
          <div className='mt-4  mx-2 container'>
            <h4 className='fw-bold'>Signin to your <br /> PopX account </h4>
            <p className='text-gray-500 '>
              Lorem ipsum dolor sit amet <br /> consectetur adipisicing elit.


            </p>


              <div style={{ color: '#7F00FF', }} className='mt-3 container '>
                <TextField color='secondary' onChange={e=>setContactdetails({...contactDetails,email:e.target.value})} size="small" className=' w-full' id="outlined-basic" label="Email*" variant="outlined" />

              </div>
              <div className='mt-4 container'>
                <TextField  color='secondary'onChange={e=>setContactdetails({...contactDetails,password:e.target.value})} size="small" className='w-full ' type='password' id="outlined-basic" label="Password*" variant="outlined" />

              </div>
                 <div className="mt-4">
                       <Button onClick={login}   className='mx-3 ' style={{ backgroundColor: '#7F00FF', border: '#7F00FF', padding: '10px 130px' }}  >
                        Login
                    </Button>
                </div>


          </div>

        </div>
      </div>
    </>
  )
}

export default Login