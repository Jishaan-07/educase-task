import React, { useState } from 'react'
import TextField from '@mui/material/TextField';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';
import Button from 'react-bootstrap/Button';
import { useNavigate } from 'react-router-dom';


const Signup = () => {
    const navigate = useNavigate()
    const [contactDetails,setContactDetails]= useState({
        fullName:'',
        phoneNumber:'',
        email:'',
        password:'',
        companyName:'',
        agency:''
    })

    console.log(contactDetails);
    

    const register= ()=>{
        if(contactDetails.fullName && contactDetails.phoneNumber && contactDetails.email && contactDetails.password && contactDetails.companyName && contactDetails.agency){
            localStorage.setItem('contactDetails',JSON.stringify(contactDetails))
            navigate('/profile')
            setContactDetails({
                fullName:'',
                phoneNumber:'',
                email:'',
                password:'',
                companyName:'',
                agency:''
            })
    }else{
        alert('please fill all the details')

    }
}
    return (
        <>
            <div className="d-flex justify-content-center align-items-center vh-100" style={{ backgroundColor: '#f8f9fa' }}>
                <div className="shadow container" style={{ width: '350px', maxWidth: '90%', height: '650px', backgroundColor: 'white', borderRadius: '20px' }}>
                    <div className='mt-4'>
                        <h3 className='fw-bold'>Create your <br /> PopX account </h3>
                    </div>
                    <div style={{ color: '#7F00FF' }} className='mt-3 container'>
                        <TextField color='secondary' onChange={e=>setContactDetails({...contactDetails,fullName:e.target.value})} size="small" className='w-full ' id="outlined-basic" label="Full Name*" variant="outlined" />

                    </div>
                    <div className='mt-4 container'>
                        <TextField  onChange={e=>setContactDetails({...contactDetails,phoneNumber:e.target.value})} color='secondary' size="small"  className='w-full ' id="outlined-basic" label="Phone number*" variant="outlined" />

                    </div>
                    <div className='mt-4 container'>
                        <TextField color='secondary' size="small"  onChange={e=>setContactDetails({...contactDetails,email:e.target.value})} type='email' className='w-full ' id="outlined-basic" label="Email address*" variant="outlined" />

                    </div>
                    <div className='mt-4 container'>
                        <TextField color='secondary'  onChange={e=>setContactDetails({...contactDetails,password:e.target.value})} size="small" type='password' className='w-full ' id="outlined-basic" label="Password*" variant="outlined" />

                    </div>
                    <div className='mt-4 container'>
                        <TextField color='secondary' size="small"  onChange={e=>setContactDetails({...contactDetails,companyName:e.target.value})} className='w-full ' id="outlined-basic" label="Company name*" variant="outlined" />

                    </div>
                    <div className="mt-4 container">
                        <FormControl>
                            <FormLabel id="demo-row-radio-buttons-group-label">Are you an Agency?*</FormLabel>
                            <RadioGroup 
                                row  onChange={e=>setContactDetails({...contactDetails,agency:e.target.value})}
                                aria-labelledby="demo-row-radio-buttons-group-label"
                                name="row-radio-buttons-group"
                            >
                                <FormControlLabel color='secondary'  value="Yes" control={<Radio />} label="Yes" />
                                <FormControlLabel color='secondary' value="No" control={<Radio />} label="No" />

                            </RadioGroup>
                        </FormControl>            
                     </div>

                <div className="mt-5">
                       <Button onClick={register}  className=' mt-4' style={{ backgroundColor: '#7F00FF', border: '#7F00FF', padding: '10px 100px' }}  >
                        Create Account
                    </Button>
                </div>
                </div>
            </div>

        </>
    )
}

export default Signup