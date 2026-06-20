import React from 'react'
import Card from 'react-bootstrap/Card'
import { Link } from 'react-router-dom'

function DestinationCard({ destination }) {
  return (
    <Card className="shadow h-100">

      <Card.Img variant="top" height="200" src={destination.image} />
      <Card.Body>
        <Card.Title>{destination.name}</Card.Title>
        <Card.Text>{destination.location}</Card.Text>
        {/* <Card.Text>{destination.category}</Card.Text> */}
        <Card.Text>₹{destination.price}</Card.Text>
        <Link to={`/destination/${destination.id}`} className="btn btn-primary"> View Details</Link>
      </Card.Body>
    </Card>
  )
}

export default DestinationCard