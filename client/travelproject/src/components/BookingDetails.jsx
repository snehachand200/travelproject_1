import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'

import {
  getBooking,
  cancelBooking
} from '../api/fetchApi'

function BookingDetails() {

  const { id } = useParams()

  const [booking, setBooking] = useState({})

  const header = {
    Authorization:
      `Token ${sessionStorage.getItem('token')}`
  }

  useEffect(() => {
    getBookingDetails()
  }, [])



  const getBookingDetails = async () => {

    try {

      const result = await getBooking(
        id,
        header
      )

      console.log(result)

      setBooking(result.data)

    }

    catch (err) {

      console.log(err)

    }
  }

  const handleCancel = async () => {

    await cancelBooking(
      booking.id,
      header
    )

    getBookingDetails()
  }

  return (
    <>
      <Navbar />


      <div className="card shadow p-4">

        <h3 className="mb-4">
          Booking Details
        </h3>

        <div className="row">

          {/* LEFT SIDE DETAILS */}
          <div className="col-md-8">

            <p>
              <strong>Package:</strong>{" "}
              {booking.package || booking.destination}
            </p>

            <p>
              <strong>Check In:</strong>{" "}
              {booking.check_in_date}
            </p>

            <p>
              <strong>Check Out:</strong>{" "}
              {booking.check_out_date}
            </p>

            <p>
              <strong>Persons:</strong>{" "}
              {booking.persons}
            </p>

            <p>
              <strong>Amount:</strong>{" "}
              ₹ {booking.total_amount}
            </p>

            <p>
              <strong>Status:</strong>{" "}
              {booking.status}
            </p>

            {
              booking.status === "Confirmed" && (
                <button
                  className="btn btn-danger"
                  onClick={handleCancel}
                >
                  Cancel Booking
                </button>
              )
            }

 

          </div>

          {/* RIGHT SIDE IMAGE */}
          <div className="col-md-4 text-center">

            <img
              src={
                booking.package_image ||
                booking.destination_image
              }
              alt="Booking"
              className="img-fluid rounded shadow"
              style={{
                height: "250px",
                width: "100%",
                objectFit: "cover"
              }}
            />


          </div>

        </div>

      </div>

      <Footer />
    </>
  )
}

export default BookingDetails