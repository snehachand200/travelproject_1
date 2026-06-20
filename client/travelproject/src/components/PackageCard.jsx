import React from 'react'
import Card from 'react-bootstrap/Card'
import { Link } from 'react-router-dom'

function PackageCard({ item }) {
  return (
    <Card className="shadow h-100">
       <Card.Img variant="top" height="200" src={item.destination_image} />
      <Card.Body>
        

        {/* <Card.Title> {item.package_name}</Card.Title> */}
        <Card.Title> {item.destination}</Card.Title>
         
        <Card.Text><strong>Duration:</strong> {item.duration}</Card.Text>
             
        <Card.Text><strong>Price:</strong> ₹ {item.package_price}</Card.Text>

        {/* <Card.Text>{item.package_details}</Card.Text> */}

        <Link to={`/package/${item.id}`} className="btn btn-primary ">View Details</Link>
      </Card.Body>
    </Card>
  )
}

export default PackageCard