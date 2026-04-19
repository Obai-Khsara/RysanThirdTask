import React, { useState } from 'react'
import { useForm } from "react-hook-form"


interface ProductInCart{
    id: number,
    name: string,
    price: number,
    img: string,
    quantity: number
}

interface CheckoutProps {
    setCartItems: React.Dispatch<React.SetStateAction<ProductInCart[]>>
}

interface FormData {
    Number: string,
    Location: string
}

interface Address {
    city: string
    street: string
}

const Checkout : React.FC<CheckoutProps> = ({setCartItems}) => {

    const { register, handleSubmit, reset , formState: { errors } } = useForm<FormData>({
        // To make errors appear on touching the input fields
        mode: "onTouched"
    })

    const [delieveryInformation] = useState([
        {
        city: "Damascus",
        street: "Al-hamra"
        },
        {
        city: "Homs",
        street: "Al-dablan"
        },
        {
        city: "Hama",
        street: "Al-nawaer"
        },
        {
        city: "Alleppo",
        street: "Al-ferdos"
        }
    ])

    // To present Address Details or not
    const[showDetails,setShowDetails] = useState(false)

    const [delieveryDetails , setDelieveryDetails] = useState<Address | null>(null)


    const onSubmit = (data: FormData)=>{
        setCartItems([])
        reset()
        setShowDetails(false)
    }

    return (
    <div className='flex flex-col justify-center items-center'>

        <h1 className='my-5 text-gray-800 font-bold md:text-2xl'>Please Enter Delivery Information</h1>

        <form onSubmit={handleSubmit(onSubmit)}
        className="border rounded-3xl flex flex-col w-[70%] justify-center items-center gap-3 p-2 md:p-4 md:gap-5">
            
            
            <label className={`${errors.Number ? "text-red-500" : "inherit"}`}>
                Your Phone Number
            </label>
            {errors.Number && <span className='text-center text-red-500'>{errors.Number.message}</span>}
            <input type="number" className={`border ${errors.Number ? "border-red-500": "border-black"} rounded-2xl pl-3 outline-hidden`}
            {...register("Number", {
                required: {value: true, message: "Phone Number is required"},
                pattern: { value: /^09\d{8}$/, message: "Phone number must be 10 digits and start with 09" }
            },)}
            />

            <label  className={`${errors.Location ? "text-red-500" : "inherit"}`}>
                Select Your Location
            </label>
            {errors.Location && <span className='text-red-500'>{errors.Location.message}</span>}
            <select
                {...register("Location", { 
                    required: {value: true, message: "Location is required"},
                    onChange: (e) => {
                        if(e.target.value !== ""){
                            setShowDetails(true)
                        } else {
                            setShowDetails(false)
                        }
                        let address = delieveryInformation.find(item => item.city === e.target.value)
                        
                        setDelieveryDetails(address || null)
                    }
                })}
                className={`border rounded-2xl outline-hidden p-1 ${errors.Location ? "border-red-500" : "border-black"}`}>
                    <option value="" selected></option>
                {   
                    delieveryInformation.map((address)=>{
                        return(
                            <option key={address.city} value={address.city}>{address.city}</option>
                        )
                    })
                }
            </select>
            
            
            {showDetails && delieveryDetails && (
            <label>Street is : {delieveryDetails.street}</label>
            )}

            <button className='border rounded-[10px] md:rounded-2xl cursor-pointer font-bold text-[13px] p-1 md:text-2xl md:p-3'
            type="submit">
                Buy
            </button>
        </form>

    </div>
)
}

export default Checkout