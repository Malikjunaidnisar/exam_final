import { useEffect, useState } from "react"
import { useParams } from "react-router"

const SingleProduct=()=>{
    const {id} =useParams()
    const [singleProduct,setsingleProduct] =useState({})

    console.log(id)
    useEffect(()=>{
        fetch(`https://dummyjson.com/products/${id}`)
        .then(res=>res.json())
        .then(data=>setsingleProduct(data))
    },[])
    return(
        <>
 
 <div className="container mx-auto bg-white p-6">
      <h1 className="mb-6 text-3xl font-bold text-gray-800">Featured Products</h1>
     
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      
        <div className="boder-green-200 overflow-hidden rounded-lg border bg-white">
         
          <img
            className="h-48 w-full object-cover"
            src={singleProduct.images}
            alt={singleProduct.id}
            />
         
          <div className="p-4">
            <h3 className="mb-2 text-lg font-semibold text-gray-800">
           
            </h3>
            <p className="mb-4 text-gray-600">{singleProduct.price}</p>
            <button
              className="w-full rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-600"
              >
              Buy Now
            </button>
          </div>
        </div>
            
       
       
        
       
      </div>
    </div>
        </>
    )
}

export default SingleProduct