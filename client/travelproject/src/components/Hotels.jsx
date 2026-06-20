import React, { useEffect, useState } from 'react'
import HotelCard from '../components/HotelCard'
import Navbar from './Navbar'
import Footer from './Footer'
import { allHotels } from '../api/fetchApi'

function Hotels() {

  const [hotels, setHotels] = useState([])

  useEffect(() => {
    getHotels()
  }, [])

  const getHotels = async () => {

    const result = await allHotels()

    if (result.status === 200) {
      setHotels(result.data)
    } else {
      console.log(result)
    }
  }

  return (
    <>
      <Navbar />

      <div className="container mt-5">
        <h2 className="mb-4">Hotels</h2>

        <div className="row">
          {
            hotels.length > 0 ?
              hotels.map((item) => (
                <div key={item.id} className="col-12 mb-3">
                  <HotelCard hotel={item} />
                </div>
              ))
              :
              <div className="text-center">
                <h4>No Hotels Available</h4>
              </div>
          }
        </div>

      </div>

      <Footer />
    </>
  )
}

export default Hotels