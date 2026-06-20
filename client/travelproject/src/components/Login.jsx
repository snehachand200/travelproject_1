import React, { useState } from 'react'
import FloatingLabel from 'react-bootstrap/FloatingLabel'
import Form from 'react-bootstrap/Form'
import { toast } from 'react-toastify'
import { userLogin } from '../api/fetchApi'
import { useNavigate, Link } from 'react-router-dom'

function Login() {

  const [user, setUser] = useState({
    username: "", password: ""
  })

  const navigate = useNavigate()

  const formSubmit = () => {

    const { username, password } = user

    if (!username || !password) {
      toast.warning("Please fill all fields")
    }
    else {
      userLogin(user).then((res) => {
        sessionStorage.setItem("token", res.data.token)
        toast.success("Login Successful")
        // Temporary redirect
        navigate("/home")
      })
        .catch((err) => {
          toast.error(
            "Invalid Username or Password"
          )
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
              Travel Booking Login
            </h2>

            <FloatingLabel controlId="username" label="Username" className="mb-3">
              <Form.Control type="text" placeholder="Username" onChange={(e) => setUser({ ...user, username: e.target.value })} />
            </FloatingLabel>

            <FloatingLabel controlId="password" label="Password" className="mb-3">
              <Form.Control type="password" placeholder="Password" onChange={(e) => setUser({ ...user, password: e.target.value })} />
            </FloatingLabel>

            <div className="d-grid">
              <button className='btn btn-primary' onClick={formSubmit}>Login</button>
            </div>

            <p className='text-center mt-3'>New User?
              <Link to="/register" className='ms-2'>Register</Link>
            </p>

          </div>
        </div>
      </div>
    </div>
  )
}

export default Login