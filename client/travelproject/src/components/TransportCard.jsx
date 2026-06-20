// import React from 'react'
// import Card from 'react-bootstrap/Card'
// import { useContext } from 'react'
// import { transportBookingContext } from './ContextApi'


// function TransportCard({ transport }) {

//   const {
//     transportBookingData,
//     setTransportBookingData
//   } = useContext(transportBookingContext)

//   const booked = transportBookingData.includes(transport.id)

//   const handleBooking = () => {
//     setTransportBookingData([
//       ...transportBookingData,
//       transport.id
//     ])
//   }
//   return (
//     <Card className="shadow mb-3">
//       <Card.Body>

//         <div className="d-flex justify-content-between align-items-center">

//           <div>
//             <Card.Title>
//               <strong>{transport.transport_type}</strong>
//             </Card.Title>

//             <Card.Text>
//               <strong>Destination:</strong> {transport.destination}
//             </Card.Text>

//             <Card.Text>
//               <strong>Price:</strong> ₹{transport.price}
//             </Card.Text>

//             <Card.Text>
//               <strong>Details:</strong> {transport.details}
//             </Card.Text>
//           </div>

//           <div>
//             <button className="btn btn-primary">
//               Book Now
//             </button>
//           </div>

//         </div>

//       </Card.Body>
//     </Card>
//   )
// }

// export default TransportCard

import React, { useContext } from 'react'
import Card from 'react-bootstrap/Card'
import { toast } from 'react-toastify'
import { transportBookingContext } from './ContextApi'

function TransportCard({ transport }) {

  const { transportBookingData, setTransportBookingData } =
    useContext(transportBookingContext)

  const booked = transportBookingData.includes(transport.id)

  const handleBooking = () => {

    setTransportBookingData([
      ...transportBookingData,
      transport.id
    ])

    toast.success(
      `${transport.transport_type} booking confirmed successfully!`
    )
  }

  return (
    <Card className="shadow mb-3">

      <Card.Body>

        <div className="d-flex justify-content-between align-items-center">

          {/* Transport Details */}

          <div>
            <Card.Title>
              <strong>{transport.transport_type}</strong>
            </Card.Title>

            <Card.Text>
              <strong>Destination:</strong> {transport.destination}
            </Card.Text>

            <Card.Text>
              <strong>Price:</strong> ₹ {transport.price}
            </Card.Text>

            <Card.Text>
              <strong>Details:</strong> {transport.details}
            </Card.Text>
          </div>

          {/* Booking Button */}

          <div>
            <button
              className={`btn ${booked ? 'btn-secondary' : 'btn-primary'}`}
              onClick={handleBooking}
              disabled={booked}
            >
              {booked ? 'Booked' : 'Book Now'}
            </button>
          </div>

        </div>

      </Card.Body>

    </Card>
  )
}

export default TransportCard