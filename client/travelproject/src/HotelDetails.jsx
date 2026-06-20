import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import Card from 'react-bootstrap/Card'

function HotelDetails() {

  const { id } = useParams()

  const [hotel, setHotel] = useState(null)

  useEffect(() => {
    getHotel()
  }, [])

  const getHotel = async () => {
    const response = await fetch(
      `http://127.0.0.1:8000/hotel/${id}/`
    )

    const data = await response.json()
    setHotel(data)
  }

  if (!hotel) {
    return <h3 className="text-center mt-5">Loading...</h3>
  }

  return (
    <div className="container mt-5">

      <Card className="shadow">

        <Card.Img
          variant="top"
          src={hotel.image}
          height="450"
          style={{ objectFit: 'cover' }}
        />

        <Card.Body>

          <h2>{hotel.hotel_name}</h2>

          <h5>{hotel.location}</h5>

          <p>
            <strong>Price:</strong> ₹{hotel.price}
          </p>

          <p>
            <strong>Rating:</strong> ⭐ {hotel.rating}
          </p>

          <p>{hotel.description}</p>

          <button className="btn btn-success">
            Reserve Room
          </button>

        </Card.Body>

      </Card>

    </div>
  )
}

export default HotelDetails