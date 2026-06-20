import React, { useEffect, useState } from 'react'
import Navbar from './Navbar'
import Footer from './Footer'
import Card from 'react-bootstrap/Card'
import { allDestinations } from '../api/fetchApi'
import { Link } from 'react-router-dom'

function Home() {

  const [destinations, setDestinations] = useState([])


  const header = {
    'Authorization': `token ${sessionStorage.getItem('token')}`,
    'Content-type': 'application/json'
  }

  useEffect(() => {

    allDestinations(header).then((res) => {
      console.log(res.data)
      setDestinations(res.data)
    }).catch((err) => {
      console.log(err)
    })
  }, [])

  return (
    <>
      <Navbar />

      <div
        className="container-fluid d-flex justify-content-center align-items-center"
        style={{ height: "450px", backgroundImage: "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e')", backgroundSize: "cover", backgroundPosition: "center" }}>
        <div className="text-center text-white">
          <h1 className="display-3 fw-bold">Explore The World</h1>

          <p className="fs-3"> Book your dream vacation today</p>

          <button className="btn btn-primary btn-lg">Explore Destinations</button>
        </div>
      </div>

      {/* Destinations Section */}
      <div className="container mt-5">

        <h2 className="mb-4">
          Popular Destinations
        </h2>
        <div className="row">
          {
            destinations.length > 0 ?
              destinations.map((item) => (
                <div className="col-md-3 mb-4" key={item.id}>
                  <Card>

                    <Card.Img variant="top" height="200" src={item.image} />
                    <Card.Body>
                      <Card.Title>
                        {item.name}
                      </Card.Title>
                      <Card.Text>
                        {item.country}
                      </Card.Text>
                      <Link to={`/destination/${item.id}`} className="btn btn-primary">View Details</Link>
                    </Card.Body>
                  </Card>
                </div>
              ))
              :
              <h4>No Destinations Found</h4>
          }
        </div>

        <div className="container py-5">

        <h2 className="text-center mb-5">
          Why Choose Us?
        </h2>

        <div className="row text-center">

          <div className="col-md-4 mb-4">
            <img
              src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05"
              alt=""
              className="img-fluid rounded shadow mb-3"
              style={{ height: "220px", width: "100%", objectFit: "cover" }}
            />

            <h4>Best Destinations</h4>

            <p>
              Explore the world's most beautiful locations
              with specially curated travel experiences.
            </p>
          </div>

          <div className="col-md-4 mb-4">
            <img
              src="https://images.unsplash.com/photo-1566073771259-6a8506099945"
              alt=""
              className="img-fluid rounded shadow mb-3"
              style={{ height: "220px", width: "100%", objectFit: "cover" }}
            />

            <h4>Luxury Hotels</h4>

            <p>
              Stay in premium hotels and resorts offering
              world-class comfort and hospitality.
            </p>
          </div>

          <div className="col-md-4 mb-4">
            <img
              src="https://images.unsplash.com/photo-1521791136064-7986c2920216"
              alt=""
              className="img-fluid rounded shadow mb-3"
              style={{ height: "220px", width: "100%", objectFit: "cover" }}
            />

            <h4>24/7 Support</h4>

            <p>
              Our travel experts are always available to
              assist you throughout your journey.
            </p>
          </div>

        </div>
      </div>


          <div className="container py-5">

        <div className="row align-items-center">

          <div className="col-md-6">

            <img
              src="https://images.unsplash.com/photo-1488646953014-85cb44e25828"
              alt=""
              className="img-fluid rounded shadow"
            />

          </div>

          <div className="col-md-6">

            <h2 className="fw-bold">
              Discover New Adventures
            </h2>

            <p className="mt-4 fs-5">
              Travel opens your mind to new cultures,
              incredible landscapes, and unforgettable
              experiences. Whether you're dreaming of
              tropical beaches, mountain escapes, or
              vibrant cities, we have the perfect
              destination waiting for you.
            </p>

            <button className="btn btn-primary btn-lg mt-3">
              Start Your Journey
            </button>

          </div>

        </div>

      </div>
      </div>
      <Footer />
    </>
  )
}

export default Home