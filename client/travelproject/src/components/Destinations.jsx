import React, { useEffect, useState } from 'react'
import Navbar from './Navbar'
import Footer from './Footer'
import { allDestinations } from '../api/fetchApi'
import DestinationCard from './DestinationCard'

function Destinations() {

  const [destinations, setDestinations] = useState([])

  const header = {
    'Authorization': `Token ${sessionStorage.getItem('token')}`,
    'Content-type': 'application/json'
  }

  useEffect(() => {

    allDestinations(header)
      .then((res) => {
        setDestinations(res.data)
      })
      .catch((err) => {
        console.log(err)
      })

  }, [])

  return (
    <>
      <Navbar />

      <div className="container mt-5">

        <h2 className="text-center mb-4">
          Popular Destinations
        </h2>

        <div className="row">

          {
            destinations.length > 0 ?

              destinations.map((item) => (

                <div
                  className="col-md-3 mb-4"
                  key={item.id}
                >
                  <DestinationCard
                    destination={item}
                  />
                </div>

              ))

              :

              <h4>No Destinations Found</h4>
          }

        </div>

      </div>

      <Footer />
    </>
  )
}

export default Destinations