import React from 'react'
import Container from 'react-bootstrap/Container'
import Nav from 'react-bootstrap/Nav'
import RBNavbar from 'react-bootstrap/Navbar'
import Button from 'react-bootstrap/Button'
import { Link,useNavigate } from 'react-router-dom'
function Navbar() {

  const navigate = useNavigate()
  const handleLogout = () => {
    sessionStorage.clear()
    navigate('/') 
  }

  return (
    <div>
      <RBNavbar bg="primary" data-bs-theme="dark">
        <Container>
          <RBNavbar.Brand href="#home">Travel Booking</RBNavbar.Brand>

          <Nav className="me-auto">
            <Nav.Link as={Link} to="/home">Home</Nav.Link>
            <Nav.Link as={Link} to="/destinations">Destinations</Nav.Link>
            <Nav.Link as={Link} to="/packages">Packages</Nav.Link>
            <Nav.Link as={Link} to="/hotel">Hotel</Nav.Link>
            <Nav.Link as={Link} to="/transport">Transport</Nav.Link>
            <Nav.Link as={Link} to="/mybookings">MyBookings</Nav.Link>
            <Nav.Link as={Link} to="/profile">Profile</Nav.Link>
          </Nav>

          {/* Right Side Logout */}
          <Nav className="ms-auto">
            <Button variant="outline-light"onClick={handleLogout}>Logout</Button>
          </Nav>

        </Container>
      </RBNavbar>
    </div>
  )
}

export default Navbar