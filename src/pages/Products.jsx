import React from 'react'
import instance from '../utils/axios'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Typography,
  Button,
} from "@material-tailwind/react";
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { PulseLoader } from 'react-spinners';
 

const Products = () => {
  let queryClient = useQueryClient()

  async function handleGetProducts() {
   let res =  await instance.get("/products")
   return res.data
  }

  async function handleDelete(id){
    let res = await instance.delete(`/products/${id}`)
    return res.data
  }
    


  const {data, isLoading, error} = useQuery({
    queryKey: ["getProducts"],
    queryFn: handleGetProducts
  })

  const deleteMutation = useMutation({
    mutationFn: handleDelete,
    onSuccess: () => {
     toast.info("product deleted")
      queryClient.invalidateQueries(["getProducts"])
    }
  })

 
  
  
  if(isLoading) return <PulseLoader className='mx-auto mt-56' size={20} color='black' />
  if(error) return <h1>{error.message}</h1>
  return (
    <div className='mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
     {data.map((product) => (
       <Card className="w-96">
      <CardHeader shadow={false} floated={false} className="h-96">
        <img
          src={product.img}
          alt="card-image"
          className="h-full w-full object-cover"
        />
      </CardHeader>
      <CardBody>
        <div className="mb-2 flex items-center justify-between">
          <Typography color="blue-gray" className="font-medium">
            {product.title}
          </Typography>
          <Typography color="blue-gray" className="font-medium">
            ${product.price} 
          </Typography>
        </div>
        <Typography
          variant="small"
          color="gray"
          className="font-normal opacity-75"
        >
          {product.desc}
        </Typography>
      </CardBody>
      <CardFooter className="pt-0">
      <Link to={`/products/${product.id}`}>  <Button
          ripple={false}
          fullWidth={true}
          className="bg-blue-gray-900/10 text-blue-gray-900 shadow-none hover:scale-105 hover:shadow-none focus:scale-105 focus:shadow-none active:scale-100"
        >
         More Info
        </Button></Link>
       <Button onClick={() => {deleteMutation.mutate(product.id)}}
          ripple={false}
          fullWidth={true}
          className="bg-blue-gray-900/10 text-blue-gray-900 shadow-none hover:scale-105 hover:shadow-none focus:scale-105 focus:shadow-none active:scale-100"
        >
         delete
        </Button>
      <Link to={`/update/${product.id}`}>  <Button
          ripple={false}
          fullWidth={true}
          className="bg-blue-gray-900/10 text-blue-gray-900 shadow-none hover:scale-105 hover:shadow-none focus:scale-105 focus:shadow-none active:scale-100"
        >
         Update
        </Button></Link>
      </CardFooter>
    </Card>
     ))}
    </div>
  )
}

export default Products
