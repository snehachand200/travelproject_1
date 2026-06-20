import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import Card from 'react-bootstrap/Card'
import { Link } from 'react-router-dom'

import {
  getDestination,
  destinationPackages,
  destinationReviews
} from '../api/fetchApi'

function DestinationDetail() {

  const { id } = useParams()

  const [destination, setDestination] = useState({})
  const [packages, setPackages] = useState([])
  const [reviews, setReviews] = useState([])

  const header = {
    'Authorization': `Token ${sessionStorage.getItem('token')}`,
    'Content-type': 'application/json'
  }

  useEffect(() => {

    getDestination(id, header).then((res) => {
      setDestination(res.data)
    })


    destinationReviews(id, header).then((res) => {
      setReviews(res.data)
    })
  }, [id])

  return (
    <>
      <Navbar />

      <div className="container mt-5">
        <div className="row">
          <div className="col-md-6">
            <img src={destination.image} alt="" className="img-fluid rounded shadow" style={{ height: "300px", width: "600px" }} />
          </div>
          <div className="col-md-6 container rounded shadow">
            <h2>{destination.name}</h2>
            <h5 className="text-muted">{destination.location}</h5>
            <p><strong>Category:</strong> {destination.category}</p>
            <p>{destination.description}</p>
            <div className="d-flex justify-content-between align-items-center mt-3">
              <h4 className="text-primary mb-0">₹ {destination.price}/- Person</h4>
              {/* <Link to={`/booking/${destination.id}`} className="btn btn-primary">Book Now</Link> */}
              <Link
    to={`/booking/${destination.id}`}
    state={{ type: 'destination' }}
    className="btn btn-primary"
>
    Book Now
</Link>
            </div>
          </div>
        </div>

        {/* Reviews */}

        <div className="mt-5 mb-5">
          <h3>Reviews</h3>
          {
            reviews.length > 0 ?

              reviews.map((item) => (

                <div className="border rounded p-3 mt-3" key={item.id}>
                  <h6>{item.user.username}</h6>

                  <p>Rating : ⭐ {item.rating}/5</p>

                  <p>{item.comment}</p>

                </div>

              ))

              :

              <h6>No Reviews Yet</h6>
          }
        </div>
      </div>
      <Footer />
    </>
  )
}

export default DestinationDetail