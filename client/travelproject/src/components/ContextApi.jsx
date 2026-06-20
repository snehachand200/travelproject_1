
import { createContext, useState } from 'react'

export const hotelBookingContext = createContext()
export const transportBookingContext = createContext()

function ContextApi({ children }) {

  const [hotelBookingData, setHotelBookingData] = useState([])
  const [transportBookingData, setTransportBookingData] = useState([])

  return (
    <hotelBookingContext.Provider
      value={{ hotelBookingData, setHotelBookingData }}
    >
      <transportBookingContext.Provider
        value={{ transportBookingData, setTransportBookingData }}
      >
        {children}
      </transportBookingContext.Provider>
    </hotelBookingContext.Provider>
  )
}

export default ContextApi