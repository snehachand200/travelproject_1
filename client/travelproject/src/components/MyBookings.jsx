

import React, { useEffect, useState } from 'react'
import Navbar from './Navbar'
import Footer from './Footer'
import { myBookings, createPayment, paymentSuccess, paymentFailed } from '../api/fetchApi'
import { useNavigate } from "react-router-dom"

function MyBookings() {

  const [bookings, setBookings] = useState([])
  const navigate = useNavigate()

  const header = {
    Authorization: `Token ${sessionStorage.getItem('token')}`
  }

  useEffect(() => {
    getBookings()
  }, [])

  const getBookings = async () => {

    try {

      const result = await myBookings(header)

      setBookings(result.data)

    } catch (err) {

      console.log(err)

    }
  }


  const handlePayment = async (booking) => {

    try {

      const result = await createPayment(
        booking.id,
        header
      )

      const options = {

        key: result.data.key,

        amount: result.data.amount,

        currency: "INR",

        name: "Travel Booking",

        description: booking.package || booking.destination,

        order_id: result.data.order_id,



        handler: async function (response) {

          console.log("Payment Success", response)

          const res = await paymentSuccess(
            booking.id,
            header
          )

          console.log("API Response", res)

          await getBookings()
        }

      }

      const paymentObject =
        new window.Razorpay(options)


      paymentObject.on(
        "payment.failed",
        async function (response) {

          console.log(
            "Payment Failed",
            response
          )

          await paymentFailed(
            booking.id,
            header
          )

          getBookings()
        }
      )

      paymentObject.open()

    }

    catch (err) {

      console.log(err)

    }

  }

  return (
    <>
      <Navbar />

      <div className="container my-5">

        <h2 className="mb-4">
          My Bookings
        </h2>

        {
          bookings.length > 0 ?

            bookings.map((booking) => (

              <div
                key={booking.id}
                className="card shadow-sm mb-3 p-3"
              >

                <div className="row align-items-center">

                  <div className="col-md-4">

                    <h5>
                      {booking.package || booking.destination}
                    </h5>

                    <small>
                      {booking.check_in_date}
                      {" - "}
                      {booking.check_out_date}
                    </small>

                  </div>

                  <div className="col-md-2">
                    ₹ {booking.total_amount}
                  </div>

                  <div className="col-md-2">
                    {booking.persons} Persons
                  </div>

                  <div className="col-md-2">

                    <span
                      className={`badge ${booking.status === "Confirmed"
                        ? "bg-success"
                        : booking.status === "Cancelled"
                          ? "bg-danger"
                          : "bg-warning text-dark"
                        }`}
                    >
                      {booking.status}
                    </span>

                  </div>

                  {/* <div className="col-md-2 text-end">

                    <button
                      className="btn btn-primary btn-sm me-2"
                      onClick={() => navigate(`/bookingdetails/${booking.id}`)}
                    >
                      View Details
                    </button>

                    {
                      booking.status === "Pending" && (
                        <button
                          className="btn btn-success btn-sm"
                          onClick={() => handlePayment(booking)}
                        >
                          Pay Now
                        </button>
                      )
                    }

            

                    {
                      booking.status === "Confirmed" && (
                        <button
                          className="btn btn-success "       
                        >
                          Paid
                        </button>
                      )
                    }

                  </div> */}

                  <div className="col-md-2">
  <div
    className="d-flex flex-column gap-2"
    style={{ width: "140px", marginLeft: "auto" }}
  >
    <button
      className="btn btn-primary btn-sm w-100"
      onClick={() => navigate(`/bookingdetails/${booking.id}`)}
    >
      View Details
    </button>

    {booking.status === "Pending" && (
      <button
        className="btn btn-success btn-sm w-100"
        onClick={() => handlePayment(booking)}
      >
        Pay Now
      </button>
    )}

    {booking.status === "Confirmed" && (
      <button
        className="btn btn-success btn-sm w-100"
        disabled
      >
        Paid
      </button>
    )}

    {booking.status === "Cancelled" && (
      <button
        className="btn btn-danger btn-sm w-100"
        disabled
      >
        Cancelled
      </button>
    )}
  </div>
</div>

                 

                </div>

              </div>

            ))

            :

            <h5>No Bookings Found</h5>
        }

      </div>

      <Footer />
    </>
  )
}

export default MyBookings