

import React, { useState } from 'react'
import Card from 'react-bootstrap/Card'

function BookingCard({ booking }) {

  const [travelers, setTravelers] = useState(
    booking.persons || 1
  )

  const [paymentMethod, setPaymentMethod] = useState('')

  return (
    <Card className="shadow mb-4">

      <Card.Body>

        {/* Top Section */}

        <div className="d-flex align-items-center mb-4">

          <img
            src={booking.destination_image}
            alt=""
            style={{
              width: "120px",
              height: "90px",
              objectFit: "cover",
              borderRadius: "10px"
            }}
          />

          <div className="ms-3">

            <h5 className="mb-1">
              {booking.destination_name}
            </h5>

            <p className="text-muted mb-0">
              Booking ID : #{booking.id}
            </p>

          </div>

        </div>

        <hr />

        {/* Booking Details */}

        <div className="row">

          <div className="col-md-3">
            <strong>Check In</strong>
            <p>{booking.check_in_date}</p>
          </div>

          <div className="col-md-3">
            <strong>Check Out</strong>
            <p>{booking.check_out_date}</p>
          </div>

          <div className="col-md-3">
            <strong>Travelers</strong>

            <select
              className="form-select"
              value={travelers}
              onChange={(e) => setTravelers(e.target.value)}
            >
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
              <option value="6">6</option>
            </select>

          </div>

          <div className="col-md-3">
            <strong>Total Price</strong>
            <p className="text-success fw-bold">
              ₹ {booking.total_amount}
            </p>
          </div>

        </div>

        <hr />

        {/* Payment */}

        <div className="row align-items-center">

          <div className="col-md-6">

            <label className="fw-bold mb-2">
              Payment Method
            </label>

            <select
              className="form-select"
              value={paymentMethod}
              onChange={(e) =>
                setPaymentMethod(e.target.value)
              }
            >
              <option value="">
                Select Payment Method
              </option>

              <option value="UPI">
                UPI
              </option>

              <option value="Credit Card">
                Credit Card
              </option>

              <option value="Debit Card">
                Debit Card
              </option>

              <option value="Net Banking">
                Net Banking
              </option>

            </select>

          </div>

          <div className="col-md-3 mt-3 mt-md-0">

            <strong>Status</strong>

            <div>

              <span
                className={`badge ${
                  booking.status === 'Confirmed'
                    ? 'bg-success'
                    : booking.status === 'Cancelled'
                    ? 'bg-danger'
                    : 'bg-warning text-dark'
                }`}
              >
                {booking.status}
              </span>

            </div>

          </div>

          <div className="col-md-3 text-end mt-3 mt-md-0">

            <button className="btn btn-success">
              Pay Now
            </button>

          </div>

        </div>

      </Card.Body>

    </Card>
  )
}

export default BookingCard