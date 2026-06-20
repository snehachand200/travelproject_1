import React, { useContext } from 'react'
import Card from 'react-bootstrap/Card'
import { hotelBookingContext } from './ContextApi'

function HotelCard({ hotel }) {

  const { hotelBookingData, setHotelBookingData } =
    useContext(hotelBookingContext)

  const booked = hotelBookingData.includes(hotel.id)

  const handleBooking = () => {
    setHotelBookingData([...hotelBookingData, hotel.id])
  }

  return (
    <Card className="shadow mb-3">
      <div className="row g-0">

        <div className="col-md-4">
          <img
            src={hotel.image}
            alt={hotel.hotel_name}
            className="img-fluid rounded-start"
            style={{
              height: "250px",
              width: "100%",
              objectFit: "cover"
            }}
          />
        </div>

        <div className="col-md-8">
          <Card.Body className="h-100">
  <div className="d-flex h-100">

    {/* Hotel Details */}
    <div className="flex-grow-1">
      <Card.Title>{hotel.hotel_name}</Card.Title>

      <Card.Text>
        <strong>Location:</strong> {hotel.destination}
      </Card.Text>

      <Card.Text>
        <strong>Price:</strong> ₹{hotel.price_per_night}
      </Card.Text>

      <Card.Text>
        <strong>Address:</strong> {hotel.address}
      </Card.Text>
    </div>

    {/* Right Center Button */}
    <div className="d-flex align-items-center ms-3">
      <button
        className={`btn ${booked ? 'btn-secondary' : 'btn-success'}`}
        onClick={handleBooking}
        disabled={booked}
      >
        {booked ? 'Booked' : 'Book Now'}
      </button>
    </div>

  </div>
</Card.Body>
        </div>

      </div>
    </Card>
  )
}

export default HotelCard