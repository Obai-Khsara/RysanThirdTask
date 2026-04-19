import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Checkout from './Checkout'

interface ProductInCart{
    id: number,
    name: string,
    price: number,
    img: string,
    quantity: number
}

interface CartProps {
    cartItems: ProductInCart[]
}

const Cart : React.FC<CartProps> = ({cartItems}) => {

    // To store total products price that exists in the cart
    const[totalPrice , setTotalPrice] = useState(0)

    // To calculate total products price that exists in the cart and update the price if we add something later
    useEffect(() => {
        let total = 0
        for(let cartItem of cartItems){
            total += cartItem.price * cartItem.quantity
        }
        setTotalPrice(total)
    }, [cartItems])
    
return (
    <>
        <h1 className='text-gray-800 my-5 text-center text-2xl'>
            {/* To choose the text based on if the cart is empty or not */}
            {cartItems.length > 0 ? "Your Cart Content" : "Your Cart is Empty"}
        </h1>


        <div className={cartItems.length > 0 ? "p-2 mb-12 md:p-3" : "hidden"}>

            <div className='flex justify-between items-center p-3 border rounded-2xl mb-3'>
                <span className='text-[10px] md:text-[25px]'>Product Image</span>
                <span className='text-[10px] md:text-[25px]'>Prodcut Name</span>
                <span className='text-[10px] md:text-[25px]'>Prodcut Quantity</span>
                <span className='text-[10px] md:text-[25px]'>Product Price</span>
            </div>

            {/* To present the products that exists in the cart */}
            {
                cartItems.map((cartItem) => {
                    return(
                        <div key={cartItem.id} className='flex justify-between items-center gap-2 p-3 border rounded-2xl mb-1'>
                            <img src={cartItem.img} alt="" className='w-15 h-15 md:w-25 md:h-25 rounded-full'/>
                            <p className='text-[12px] md:text-[25px]'>{cartItem.name}</p>
                            <p className='text-[12px] md:text-[25px]'>{cartItem.quantity}</p>
                            <p className='text-[12px] md:text-[25px]'>{cartItem.price}$</p>
                        </div>
                    )
                })
            }

            <hr className='mt-8'/>
            <div className='flex justify-between items-center'>
                <span className='text-[18px] md:text-[25px]'>Total Price</span>
                <span className='text-[18px] md:text-[25px]'> {totalPrice} $</span>
            </div>

            <div className='flex justify-center items-center mt-3'>
                <button className='border rounded-2xl cursor-pointer font-bold text-[13px] p-1 md:text-2xl md:p-3'>
                    <Link to={"/checkout"}>
                        Proceed To Checkout
                    </Link>
                </button>
            </div>
        </div>


    </>
)
}

export default Cart