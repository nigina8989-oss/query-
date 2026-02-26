import {
  Card,
  Input,
  Button,
  Typography,
} from "@material-tailwind/react";
import { useForm } from "react-hook-form";
import instance from "../utils/axios";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router-dom";
import { PulseLoader } from "react-spinners";
import { toast } from "react-toastify";
 
export function Update() {

    const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const { id } = useParams()
  const nav = useNavigate()


 async function handleGetProduct() {
   let res =  await instance.get(`/products/${id}`)
   return res.data
  } 

   const {isLoading, error, data} = useQuery({
    queryKey: ["getProductId"],
    queryFn: handleGetProduct
  })

 
  
  
 

   async function handleUpdateProduct(product) {
    let res = await instance.put("/products", product) 
    return res
  }

  

  const productMutation = useMutation({
    mutationFn: handleUpdateProduct,
    onSuccess: () => {  
        toast.info("product updated")
        nav("/") 
    }
 
  })

  const onSubmit = (data) => {
    productMutation.mutate(data)
  } 

   if(isLoading) return <PulseLoader className='mx-auto mt-56' size={20} color='black' />
  if(error) return <h1>{error.message}</h1>

  return (
     <Card color="transparent" shadow={false}>
      <Typography variant="h4" color="blue-gray">
       Update
      </Typography>
    
      <form onSubmit={handleSubmit(onSubmit)} className="mt-8 mb-2 w-80 max-w-screen-lg sm:w-96">
        <div className="mb-1 flex flex-col gap-6">
          <Typography variant="h6" color="blue-gray" className="-mb-3">
           title
          </Typography> 
          <Input
          defaultValue={data.title}  
          {...register("title", {required: "title is required"})}
            size="lg"
            className=" !border-t-blue-gray-200 focus:!border-t-gray-900"
            labelProps={{
              className: "before:content-none after:content-none",
            }}
          />
          <Typography variant="h6" color="blue-gray" className="-mb-3">
            img url
          </Typography>
          <Input
          defaultValue={data.img}
              {...register("img", {required: "img url is required"})}
            size="lg"
            className=" !border-t-blue-gray-200 focus:!border-t-gray-900" 
            labelProps={{
              className: "before:content-none after:content-none",
            }}
          /> 
          <Typography variant="h6" color="blue-gray" className="-mb-3"> 
            price
          </Typography>
          <Input
          defaultValue={data.price}
              {...register("price", {required: "price is required"})}
            type="number"
            size="lg"
            className=" !border-t-blue-gray-200 focus:!border-t-gray-900"
            labelProps={{
              className: "before:content-none after:content-none",
            }}
          />
          <Typography variant="h6" color="blue-gray" className="-mb-3">
            desc
          </Typography>
          <Input
          defaultValue={data.desc}
                {...register("desc", {required: "desc is required"})}
            
            size="lg"
            className=" !border-t-blue-gray-200 focus:!border-t-gray-900"
            labelProps={{
              className: "before:content-none after:content-none",
            }}
          />
        </div>
        <Button type="submit" className="mt-6" fullWidth>
          update
        </Button>
      </form>
    </Card>
  );
}