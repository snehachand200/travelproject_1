import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import Card from 'react-bootstrap/Card'
import Spinner from 'react-bootstrap/Spinner'
import Navbar from './Navbar'
import Footer from './Footer'
import { Link } from 'react-router-dom'

function PackageDetail() {

  const { id } = useParams()

  const [packageData, setPackageData] = useState(null)

  useEffect(() => {
    getPackageDetail()
  }, [])

  const getPackageDetail = async () => {
    try {
      const response = await fetch(`http://127.0.0.1:8000/tourpackage/${id}/`)
      const data = await response.json()
      setPackageData(data)
    }
    catch (err) {
      console.log(err)
    }
  }

  if (!packageData) {
    return (
      <div className="text-center mt-5">
        <Spinner animation="border" />
      </div>
    )
  }

  return (
    <>
    <Navbar />
      <div className="container my-5">

        <Card className="shadow">

          <Card.Img variant="top" height="300" width={"200"} src={packageData.destination_image}/>

          <Card.Body>

            <h2>{packageData.package_name}</h2>

            <h4 className="text-primary">{packageData.destination}</h4>
             <hr /> 
            <p><strong>Duration:</strong> {packageData.duration}</p>
            <p><strong>Price:</strong> ₹ {packageData.package_price}</p>
            <p><strong>Package Details:</strong></p>
            <p>{packageData.package_details}</p>
            
            {/* <Link to={`/booking/${packageData.id}`} className="btn btn-success">Book Now</Link> */}
            <Link
    to={`/booking/${packageData.id}`}
    state={{ type: 'package' }}
    className="btn btn-success"
>
    Book Now
</Link>

          </Card.Body>
        </Card>
      </div>
      <Footer/>
    </>
  )
}

export default PackageDetail