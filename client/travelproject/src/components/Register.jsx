import React, { useState } from 'react'
import FloatingLabel from 'react-bootstrap/FloatingLabel'
import Form from 'react-bootstrap/Form'
import { userRegister } from '../api/fetchApi'
import { toast } from 'react-toastify'
import { useNavigate, Link } from 'react-router-dom'

function Register() {

  const [user, setUser] = useState({
    username: "",email: "",password: ""
  })

  const navigate = useNavigate()

  const formSubmit = () => {

    const { username, email, password } = user

    if (!username || !email || !password) {
      toast.warning("Please fill all fields")
    }
    else {
      userRegister(user)
        .then((res) => {
          toast.success("Registration Successful")
          navigate("/")
        })
        .catch((err) => {
          toast.error("Username already exists")
          console.log(err)
        })
    }
  }

  return (
    <div className="container-fluid d-flex justify-content-center align-items-center" style={{ minHeight: "100vh" }}>
    <div className='container mt-5'>
      <div className='row justify-content-center'>
        <div className='col-md-6 border shadow p-4 rounded'>

          <h2 className='text-center mb-4'>
            Travel Booking Registration
          </h2>

          <FloatingLabel controlId="username" label="Username" className="mb-3">
            <Form.Control type="text" placeholder="Username" onChange={(e) => setUser({...user,username: e.target.value})}/>
          </FloatingLabel>

          <FloatingLabel controlId="email" label="Email" className="mb-3">
            <Form.Control type="email" placeholder="Email" onChange={(e) =>setUser({...user,email: e.target.value})}/>
          </FloatingLabel>

          <FloatingLabel controlId="password" label="Password" className="mb-3">
            <Form.Control type="password" placeholder="Password" onChange={(e) =>setUser({...user,password: e.target.value})}/>
          </FloatingLabel>

          <div className="d-grid">
            <button className='btn btn-primary' onClick={formSubmit}>Register</button>
          </div>

          <p className='text-center mt-3'>Already have an account?
            <Link to="/" className='ms-2'>Login</Link>
          </p>

        </div>
      </div>
    </div>
    </div>
  )
}

export default Register