import React, { useEffect, useState } from 'react'
import { useParams, useLocation, useNavigate } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import { addBooking, getDestination } from '../api/fetchApi'
import { toast } from 'react-toastify'
import { getPackage } from '../api/fetchApi'

function Booking() {

    const { id } = useParams()
    const location = useLocation()
    const navigate = useNavigate()

    const [details, setDetails] = useState({})
    const [loading, setLoading] = useState(false)

    const [bookingData, setBookingData] = useState({
        check_in_date: '',
        check_out_date: '',
        persons: 1
    })

    const header = {
        Authorization: `Token ${sessionStorage.getItem('token')}`,
        'Content-Type': 'application/json'
    }

    // ---------------- LOAD DATA ----------------
    // useEffect(() => {

    //     if (location.state?.type === 'destination') {
    //         getDestination(id, header)
    //             .then((res) => setDetails(res.data))
    //             .catch((err) => console.log(err))
    //     }

    //     if (location.state?.type === 'package') {
    //         setDetails(location.state.packageData || {})
    //     }

    // }, [id])

    useEffect(() => {

        if (location.state?.type === "destination") {

            getDestination(id, header)
                .then((res) => setDetails(res.data))
                .catch((err) => console.log(err))
        }

        if (location.state?.type === "package") {

            getPackage(id, header)
                .then((res) => setDetails(res.data))
                .catch((err) => console.log(err))
        }

    }, [id])

    // ---------------- TOTAL PRICE ----------------
    // const totalAmount = (details.price || 0) * bookingData.persons

    const totalAmount =
        (
            location.state?.type === "destination"
                ? details.price
                : details.package_price
        ) * bookingData.persons || 0

    // ---------------- BOOKING ----------------
    const handleBooking = async () => {

        if (!bookingData.check_in_date || !bookingData.check_out_date) {
            toast.error("Please select dates")
            return
        }

        try {

            setLoading(true)

            // const reqBody = {
            //     destination: details.name,
            //     check_in_date: bookingData.check_in_date,
            //     check_out_date: bookingData.check_out_date,
            //     persons: bookingData.persons,
            //     total_amount: totalAmount
            // }

            // console.log(reqBody)

            const reqBody =
                location.state?.type === "package"
                    ? {
                        package: details.package_name,
                        check_in_date: bookingData.check_in_date,
                        check_out_date: bookingData.check_out_date,
                        persons: bookingData.persons,
                        total_amount: totalAmount
                    }
                    : {
                        destination: details.name,
                        check_in_date: bookingData.check_in_date,
                        check_out_date: bookingData.check_out_date,
                        persons: bookingData.persons,
                        total_amount: totalAmount
                    }

            const result = await addBooking(reqBody, header)

            if (result.status === 200 || result.status === 201) {
                toast.success("Booking Successful")
                navigate('/mybookings')
            }

        } catch (err) {

            console.log(err.response?.data)

            toast.error(
                JSON.stringify(
                    err.response?.data || "Booking Failed"
                )
            )

        } finally {
            setLoading(false)
        }
    }

    return (
        <>
            <Navbar />

            <div className="container my-5">

                <div className="card shadow p-4">

                    <h2 className="text-center mb-4">
                        CONFIRM YOUR BOOKING
                    </h2>

                    {/* DETAILS */}
                    <div className="d-flex align-items-center mb-4">

                        {/* <img
                            src={details.image}
                            alt=""
                            style={{
                                width: '300px',
                                height: '120px',
                                objectFit: 'cover',
                                borderRadius: '10px'
                            }}
                        /> */}

                        <img
                            src={
                                location.state?.type === "destination"
                                    ? details.image
                                    : details.destination_image
                            }
                            alt=""
                        />
{/* <img
  src={
    location.state?.type === "destination"
      ? details.image
      : details.package_image
  }
  alt=""
  style={{
    width: "300px",
    height: "180px",
    objectFit: "cover",
    borderRadius: "10px"
  }}
/> */}


                        {/* <div className="ms-4">
                            <h5>{details.name}</h5>
                            <h5 className="text-muted">{details.location}</h5>
                            <h5>₹ {details.price} / Person</h5>
                        </div> */}

                        <div className="ms-4">

                            {
                                location.state?.type === "package" ? (
                                    <>
                                        <h5>{details.package_name}</h5>

                                        <h6 className="text-muted">
                                            {details.destination}
                                        </h6>

                                        <h5>
                                            ₹ {details.package_price}
                                        </h5>
                                    </>
                                ) : (
                                    <>
                                        <h5>{details.name}</h5>

                                        <h6 className="text-muted">
                                            {details.location}
                                        </h6>

                                        <h5>
                                            ₹ {details.price}
                                        </h5>
                                    </>
                                )
                            }

                        </div>
                    </div>

                    <hr />

                    {/* CHECK IN */}
                    <label className="fw-bold mb-2">Check In Date</label>
                    <input
                        type="date"
                        className="form-control mb-3"
                        onChange={(e) =>
                            setBookingData({
                                ...bookingData,
                                check_in_date: e.target.value
                            })
                        }
                    />

                    {/* CHECK OUT */}
                    <label className="fw-bold mb-2">Check Out Date</label>
                    <input
                        type="date"
                        className="form-control mb-3"
                        onChange={(e) =>
                            setBookingData({
                                ...bookingData,
                                check_out_date: e.target.value
                            })
                        }
                    />

                    {/* TRAVELERS */}
                    <label className="fw-bold mb-2">Travelers</label>
                    <select
                        className="form-select mb-3"
                        onChange={(e) =>
                            setBookingData({
                                ...bookingData,
                                persons: Number(e.target.value)
                            })
                        }
                    >
                        <option value="1">1 Traveler</option>
                        <option value="2">2 Travelers</option>
                        <option value="3">3 Travelers</option>
                        <option value="4">4 Travelers</option>
                        <option value="5">5 Travelers</option>
                        <option value="6">6 Travelers</option>
                    </select>

                    {/* TOTAL */}
                    <div className="alert alert-info">
                        <h4>
                            Total Amount:
                            <span className="text-success ms-2">
                                ₹ {totalAmount}
                            </span>
                        </h4>
                    </div>

                    {/* BUTTON */}
                    <button
                        className="btn btn-success w-100"
                        onClick={handleBooking}
                        disabled={loading}
                    >
                        {loading ? "Processing..." : "Confirm Booking"}
                    </button>

                </div>
            </div>

            <Footer />
        </>
    )
}

export default Booking