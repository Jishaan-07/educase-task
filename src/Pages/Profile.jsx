import React, { useEffect, useState } from 'react'
import profileimg from '../assets/profile.png'

const Profile = () => {
  const [contactDetails, setContactDetails] = useState({
    fullName: '',
    email: '',
  })

  useEffect(() => {
    const storedDetails = localStorage.getItem('contactDetails') // Changed to 'userDetails'
    if (storedDetails) {
      setContactDetails(JSON.parse(storedDetails))
    }
  }, [])

  return (
    <div className="d-flex justify-content-center align-items-center vh-100" style={{ backgroundColor: '#f8f9fa' }}>
      <div className="shadow d-flex flex-column" style={{  width: '350px',  maxWidth: '90%',  height: '650px',   backgroundColor: 'white',  borderRadius: '20px', overflow: 'hidden'    }}>
        <div className="container pt-4 pb-3">
          <h4 className="fw-semibold">Account Settings</h4>
        </div>
        
        <div style={{ 
          flex: 1, 
          backgroundColor: '#f8f9fa'
        }} className="p-4">
          
          {/* Profile Section */}
          <div className="d-flex align-items-center mb-4">
            <div>
              <img 
                style={{ width: '80px' , objectFit: 'cover' }} 
                src={profileimg} 
                alt="Profile" 
              />
            </div>
            <div className="ms-3">
              <p className="fw-bold mb-1">{contactDetails.fullName || 'No name provided'}</p>
              <p className="text-muted mb-0">{contactDetails.email || 'No email provided'}</p>
            </div>
          </div>

          <p style={{ fontSize: '13px' }} className="text-dark mb-4">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Non aliquam, 
            necessitatibus modi sint harum molestias hic suscipit odit vitae cum 
            laudantium 
          </p>

          <hr style={{
            border: 'none',
            borderTop: '3px dotted #ccc',
          }} />

        </div>
      </div>
    </div>
  )
}

export default Profile