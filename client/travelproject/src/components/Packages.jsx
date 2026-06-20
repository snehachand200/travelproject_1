// import React, { useEffect, useState } from 'react'
// import Navbar from './Navbar'
// import Footer from './Footer'
// import { allPackages } from '../api/fetchApi'
// import PackageCard from './PackageCard'

// function Packages() {

//   const [packages, setPackages] = useState([])

//   const header = {
//     'Authorization': `Token ${sessionStorage.getItem('token')}`,
//     'Content-type': 'application/json'
//   }

//   useEffect(() => {

//     allPackages(header)
//       .then((res) => {
//         setPackages(res.data)
//       })
//       .catch((err) => {
//         console.log(err)
//       })

//   }, [])

//   return (
//     <>
//       <Navbar />

//       <div className="container mt-5">

//         <h2 className="text-center mb-4">
//           Popular Packages
//         </h2>

//         <div className="row">

//           {
//             packages.length > 0 ?

//               packages.map((item) => (

//                 <div
//                   className="col-md-3 mb-4"
//                   key={item.id}
//                 >
//                   <PackageCard item={item} />
//                 </div>

//               ))

//               :

//               <h4>No Packages Found</h4>
//           }

//         </div>

//       </div>

//       <Footer />
//     </>
//   )
// }

// export default Packages

import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import { allPackages } from '../api/fetchApi'

function Packages() {

    const [packages, setPackages] = useState([])
    const navigate = useNavigate()

    const header = {
        Authorization: `Token ${sessionStorage.getItem('token')}`,
        'Content-Type': 'application/json'
    }

    // ---------------- FETCH PACKAGES ----------------
    useEffect(() => {
        allPackages(header)
            .then((res) => setPackages(res.data))
            .catch((err) => console.log(err))
    }, [])

    return (
        <>
            <Navbar />

            <div className="container my-4">

                <h2 className="mb-4">Tour Packages</h2>

                <div className="row">

                    {packages.map((pkg) => (

                        <div className="col-md-4 mb-4" key={pkg.id}>

                            <div className="card shadow p-3">

                                {/* IMAGE */}
                                <img
                                    src={pkg.destination_image}
                                    alt={pkg.package_name}
                                    className="img-fluid mb-2"
                                    style={{ height: "180px", objectFit: "cover" }}
                                />

                                {/* PACKAGE INFO */}
                                <h5>{pkg.package_name}</h5>
                                <p className="text-muted">
                                    {pkg.destination}
                                </p>

                               
                                <p className="text-muted">
                                    {pkg.duration}
                                </p>

                                <p className="text-muted">
                                    {pkg.package_details}
                                </p>

                                <p className="fw-bold">
                                    ₹ {pkg.package_price}
                                </p>

                                {/* ---------------- BOOK NOW BUTTON ---------------- */}
                                <button
                                    className="btn btn-primary w-100"
                                    onClick={() =>
                                        navigate(`/booking/${pkg.id}`, {
                                            state: {
                                                type: "package",

                                                // 🔥 VERY IMPORTANT FIX
                                                destinationName: pkg.destination,
                                                packageName: pkg.package_name
                                            }
                                        })
                                    }
                                >
                                    Book Now
                                </button>

                            </div>

                        </div>

                    ))}

                </div>
            </div>

            <Footer />
        </>
    )
}

export default Packages