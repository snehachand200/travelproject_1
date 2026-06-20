
import './App.css'
import {Routes,Route} from 'react-router-dom'
import Register from './components/Register'
import Login from './components/Login'
import Home from './components/Home'
import Destinations from './components/Destinations'
import Packages from './components/Packages'
import Hotels from './components/Hotels'
import Transport from './components/Transport'
import MyBookings from './components/MyBookings'
import Profile from './components/Profile'
import DestinationDetail from './components/DestinationDetail'
import PackageDetail from './components/PackageDetail'
import HotelDetails from './HotelDetails'
import Booking from './components/Booking'
import BookingDetails from './components/BookingDetails'
import {ToastContainer} from 'react-toastify'
function App() {


  return (
    <>
      <Routes>
        <Route path='register' element={<Register/>}/>
        <Route path="/" element={<Login />} />
        <Route path='/home' element={<Home/>}/>
        <Route path="/destinations" element={<Destinations />} />
        <Route path="/packages" element={<Packages />} />
        <Route path="/package/:id" element={<PackageDetail />} />
        <Route path="/hotel" element={<Hotels/>} />
        <Route path="/hotel/:id" element={<HotelDetails />} />
        <Route path="/transport" element={<Transport />} />
        <Route path="/mybookings" element={<MyBookings />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/destination/:id" element={<DestinationDetail />}/>
        <Route path="/booking/:id" element={<Booking />}/>
        <Route path="/bookingdetails/:id" element={<BookingDetails />}/>
        
      </Routes>
    
      <ToastContainer/>
    </>
  )
}

export default App
