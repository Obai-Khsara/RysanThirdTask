import React from 'react'
import { Link } from 'react-router-dom'

interface CartItem {
        id: number,
        name: string,
        price: number,
        img: string,
        quantity: number
}

interface HeaderProps {
    cartItems: CartItem[]
}


const Header : React.FC<HeaderProps> = ({cartItems}) => {
return (
    <div className='flex justify-between items-center text-white bg-black p-1 md:p-2 md:text-2xl lg:p-7'>
        <h1 className='cursor-pointer'>
            <Link to={"/"}>
                RysanTask
            </Link>
        </h1>


        <ul className='flex justify-between gap-2 md:gap-6.5 cursor-pointer'>
            <li>
                <Link to={"/cart"} className='relative'>
                    Cart
                    <span className='bg-red-500 text-center absolute text-[15px] -top-1 -left-2 w-2.5 h-5 md:w-4 md:h-6 md:text-[20px] lg:-top-4 lg:-left-5 lg:w-7 lg:h-7 rounded lg:text-2xl'>
                        {cartItems.length}
                    </span>
                </Link>
            </li>
            <li>
                <Link to={"/checkout"}>
                    Checkout
                </Link>
            </li>
        </ul>
    </div>
)
}

export default Header