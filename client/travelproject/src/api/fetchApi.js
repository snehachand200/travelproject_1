import commonApi from "./commonApi";

export const userRegister=(data)=>{
    return commonApi('http://127.0.0.1:8000/user/','POST',data,'')
}

export const userLogin=(data)=>{
    return commonApi('http://127.0.0.1:8000/login/','POST',data,'')
}

export const allDestinations = (header) => {
    return commonApi('http://127.0.0.1:8000/destination/','GET','',header)
}

export const getDestination = (id, header) => {
    return commonApi(`http://127.0.0.1:8000/destination/${id}/`,"GET","",header)
}

export const allPackages = (header) => {
    return commonApi("http://127.0.0.1:8000/tourpackage/","GET","",header)
}

export const destinationPackages = (header) => {
    return commonApi(`http://127.0.0.1:8000/destination/packages/`,"GET","",header)
}

export const destinationReviews = (id, header) => {
    return commonApi(`http://127.0.0.1:8000/destination/${id}/reviews/`,"GET","",header)
}


export const allHotels = (header) => {
    return commonApi('http://127.0.0.1:8000/hotel/','GET','',header)
}

export const getHotel = (id, header) => {
    return commonApi(`http://127.0.0.1:8000/hotel/${id}/`,'GET','',header)
}

export const allTransport = () => {
    return commonApi('http://127.0.0.1:8000/transport/','GET','','')
}

export const addBooking = (data, header) => {
    return commonApi(
        'http://127.0.0.1:8000/booking/',
        'POST',
        data,
        header
    )
}

export const allBookings = () => {
    return commonApi(
        'http://127.0.0.1:8000/booking/',
        'GET',
        '',
        ''
    )
}

export const getPackage = (id, header) => {
    return commonApi(
        `http://127.0.0.1:8000/tourpackage/${id}/`,
        'GET',
        '',
        header
    )
}

export const myBookings = (header) => {
  return commonApi(
    "http://127.0.0.1:8000/booking/my_bookings/",
    "GET",
    "",
    header
  )
}

export const createPayment = (id, header) => {

  return commonApi(
    `http://127.0.0.1:8000/booking/${id}/create_payment/`,
    "POST",
    {},
    header
  )

}

export const paymentSuccess = (id, header) => {

    return commonApi(
        `http://127.0.0.1:8000/booking/${id}/payment_success/`,
        "POST",
        {},
        header
    )
}

export const paymentFailed = (id, header) => {

    return commonApi(
        `http://127.0.0.1:8000/booking/${id}/payment_failed/`,
        "POST",
        {},
        header
    )
}



export const getBooking = (
  id,
  header
) => {

  return commonApi(
    `http://127.0.0.1:8000/booking/${id}/`,
    "GET",
    "",
    header
  )
}


export const cancelBooking = (
  id,
  header
) => {

  return commonApi(
    `http://127.0.0.1:8000/booking/${id}/cancel_booking/`,
    "POST",
    {},
    header
  )
}