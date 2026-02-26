import { useEffect, useState } from "react"
import { useParams, Link } from "react-router-dom"
import instance from "../utils/axios"
import { useQuery } from "@tanstack/react-query"
import { PulseLoader } from "react-spinners"

const MoreInfo = () => {
  const { id } = useParams()


 async function handleGetProduct() {
   let res =  await instance.get(`/products/${id}`)
   return res.data
  } 

   const {isLoading, error, data} = useQuery({
    queryKey: ["getProductId"],
    queryFn: handleGetProduct
  })

 
  
  
  if(isLoading) return <PulseLoader className='mx-auto mt-56' size={20} color='black' />
  if(error) return <h1>{error.message}</h1>

  return (
    <div>
      <img src={data.img} alt="" /> 
      <h2>{data.title}</h2>
      <p>{data.price}</p>
      <p>{data.desc}</p>

      <Link to="/">
        <button>Back</button>
      </Link>
    </div>
  )
}

export default MoreInfo
