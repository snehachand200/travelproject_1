// import React, { useEffect, useState } from 'react'
// import Navbar from './Navbar'
// import Footer from './Footer'
// import TransportCard from '../components/TransportCard'
// import { allTransport } from '../api/fetchApi'

// function Transport() {

//     const [transports, setTransports] = useState([])

//     useEffect(() => {
//         getTransport()
//     }, [])

//     const getTransport = async () => {

//         const result = await allTransport()

//         if (result.status === 200) {
//             setTransports(result.data)
//         } else {
//             console.log(result)
//         }
//     }

//     return (
//         <>
//             <Navbar />

//             <div className="container mt-5">

//                 <h2 className="text-center mb-4">
//                     Transportation Services
//                 </h2>

//                 {/* Transport Categories */}

//                 <div className="row mb-5">

//                     <div className="col-md-3 mb-3">
//                         <div className="card shadow text-center p-4">
//                             <h1>✈️</h1>
//                             <h5>Flight</h5>
//                             <p>Domestic & International Flights</p>
//                         </div>
//                     </div>

//                     <div className="col-md-3 mb-3">
//                         <div className="card shadow text-center p-4">
//                             <h1>🚆</h1>
//                             <h5>Train</h5>
//                             <p>Comfortable Railway Journeys</p>
//                         </div>
//                     </div>

//                     <div className="col-md-3 mb-3">
//                         <div className="card shadow text-center p-4">
//                             <h1>🚌</h1>
//                             <h5>Bus</h5>
//                             <p>AC & Non-AC Bus Services</p>
//                         </div>
//                     </div>

//                     <div className="col-md-3 mb-3">
//                         <div className="card shadow text-center p-4">
//                             <h1>🚕</h1>
//                             <h5>Taxi</h5>
//                             <p>Local & Outstation Cabs</p>
//                         </div>
//                     </div>

//                 </div>

//                 {/* Available Transport */}

//                 <h3 className="mb-4">
//                     Available Transport
//                 </h3>

//                 {
//                     transports.length > 0 ?

//                         transports.map(item => (
//                             <TransportCard
//                                 key={item.id}
//                                 transport={item}
//                             />
//                         ))

//                         :

//                         <div className="text-center">
//                             <h4>No Transport Available</h4>
//                         </div>
//                 }

//             </div>

//             <Footer />
//         </>
//     )
// }

// export default Transport

import React, { useEffect, useState } from 'react'
import Navbar from './Navbar'
import Footer from './Footer'
import TransportCard from '../components/TransportCard'
import { allTransport } from '../api/fetchApi'

function Transport() {

  const [transports, setTransports] = useState([])

  useEffect(() => {
    getTransport()
  }, [])

  const getTransport = async () => {

    const result = await allTransport()

    if (result.status === 200) {
      setTransports(result.data)
    }
    else {
      console.log(result)
    }
  }

  return (
    <>
      <Navbar />

      <div className="container mt-5">

        <h2 className="text-center mb-4">
          Transportation Services
        </h2>

        {/* Transport Categories */}

        <div className="row mb-5">

          <div className="col-md-3 mb-3">
            <div className="card shadow text-center p-4">
              <h1>✈️</h1>
              <h5>Flight</h5>
              <p>Domestic & International Flights</p>
            </div>
          </div>

          <div className="col-md-3 mb-3">
            <div className="card shadow text-center p-4">
              <h1>🚆</h1>
              <h5>Train</h5>
              <p>Comfortable Railway Journeys</p>
            </div>
          </div>

          <div className="col-md-3 mb-3">
            <div className="card shadow text-center p-4">
              <h1>🚌</h1>
              <h5>Bus</h5>
              <p>AC & Non-AC Bus Services</p>
            </div>
          </div>

          <div className="col-md-3 mb-3">
            <div className="card shadow text-center p-4">
              <h1>🚕</h1>
              <h5>Taxi</h5>
              <p>Local & Outstation Taxi Services</p>
            </div>
          </div>

        </div>

        {/* Available Transport */}

        <h3 className="mb-4">
          Available Transport
        </h3>

        {
          transports.length > 0 ?

            transports.map(item => (
              <TransportCard
                key={item.id}
                transport={item}
              />
            ))

            :

            <div className="text-center">
              <h4>No Transport Available</h4>
            </div>
        }

      </div>

      <Footer />
    </>
  )
}

export default Transport