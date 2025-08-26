import React from 'react';
import Button from 'react-bootstrap/Button';

import 'bootstrap/dist/css/bootstrap.min.css';
import { Link, useNavigate } from 'react-router-dom';

const Landing = () => {
      const navigate = useNavigate()

    return (
        <div className="d-flex justify-content-center align-items-center vh-100" style={{ backgroundColor: '#f8f9fa' }}>
            <div className="shadow" style={{ width: '350px', maxWidth: '90%', height: '650px', backgroundColor: 'white', borderRadius: '20px' }}>
                <div className="container mx-2" style={{ marginTop: '400px' }}>
                    <h3 style={{ fontFamily: "Roboto, sans-serif" }} className='fw-bolder'>Welcome to PopX</h3>
                    <p className='text-gray-500 '>Lorem ipsum dolor sit amet <br /> consectetur adipisicing elit.</p>
                    <Button onClick={()=>navigate('/signUp')} className='' style={{ backgroundColor: '#7F00FF', border: '#7F00FF', padding: '10px 100px' }}  >
                        Create Account
                    </Button>
                
                        <Button onClick={()=>navigate('/login')}  className='mt-2 text-black fw-bold' style={{ backgroundColor: '#C5B4E3', border: '#C5B4E3', padding: '10px 62px' }}  >
                            Already Registered? Login
                        </Button>
                
                    {/* <Button className='mt-2 text-justify py-3  text-black container ' style={{paddingRight:'10px', backgroundColor: '#C5B4E3',border:'#C5B4E3' }}  >
                        Already Registered ? Login
                    </Button> */}
                </div>
            </div>
        </div>
    );
};

export default Landing;