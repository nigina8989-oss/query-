import {
  Card,
  Input,
  Button,
  Typography,
} from "@material-tailwind/react";
import { useForm } from "react-hook-form";
import instance from "../utils/axios";
import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
 
export function Create() {

    const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  let nav= useNavigate()

   async function handleCreateProduct(product) {
    let res = await instance.post("/products", product) 
    return res
  }

  const productMutation = useMutation({
    mutationFn: handleCreateProduct,
    onSuccess: () => {
       toast.success("product created")
       nav("/")
    }
 
  })

  const onSubmit = (data) => {
    productMutation.mutate(data)
  }


  return (
     <Card color="transparent" shadow={false}>
      <Typography variant="h4" color="blue-gray">
       Create
      </Typography>
    
      <form onSubmit={handleSubmit(onSubmit)} className="mt-8 mb-2 w-80 max-w-screen-lg sm:w-96">
        <div className="mb-1 flex flex-col gap-6">
          <Typography variant="h6" color="blue-gray" className="-mb-3">
           title
          </Typography>
          <Input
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
                {...register("desc", {required: "desc is required"})}
            
            size="lg"
            className=" !border-t-blue-gray-200 focus:!border-t-gray-900"
            labelProps={{
              className: "before:content-none after:content-none",
            }}
          />
        </div>
        <Button type="submit" className="mt-6" fullWidth>
          create
        </Button>
      </form>
    </Card>
  );
}