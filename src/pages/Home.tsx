import React, { useEffect, useState } from 'react'
import { Atom } from 'react-loading-indicators'

interface Product {
    id: number,
    name: string,
    price: number,
    img: string
}

interface ProductInCart {
    id: number,
    name: string,
    price: number,
    img: string,
    quantity: number
}

interface HomeProps {
    products: Product[]
    cartItems: ProductInCart[]
    setCartItems: React.Dispatch<React.SetStateAction<ProductInCart[]>>
}


const Home : React.FC<HomeProps> = ({ products, cartItems, setCartItems }) => {


    // To present and disappear the loader and content
    const [showLoading, setShowLoading] = useState(true)


    // To change the value of showLoading after specific time to imitate get the data from the database using the API
    useEffect(() => {
        setTimeout(() => {
            setShowLoading(false)
        }, 4500)
    }, [])



    function addToCart(product : Product) {
        if (cartItems.length === 0) {
            setCartItems([...cartItems, { ...product, quantity: 1 }])
        } else {
            let exists = cartItems.some(cartItem => cartItem.id == product.id)
            if (!exists) {
                setCartItems([...cartItems, { ...product, quantity: 1 }])
            } else {
                // const newCartItems = cartItems.map((cartItem) => {
                //     if (cartItem.id == product.id) {
                //         let updatedItem = { ...cartItem, quantity: cartItem.quantity + 1 }
                //         return updatedItem
                //     } else {
                //         return cartItem
                //     }
                // })
                // setCartItems(newCartItems)
                const updatedCart = cartItems.map(cartItem =>
                cartItem.id === product.id
                ? { ...cartItem, quantity: cartItem.quantity + 1 }
                : cartItem
                )
                setCartItems(updatedCart)
            }
        }
    }

    return (
        <>
            <div className='mb-6'>

                {/* The Loading element appear at the begining */}
                {
                    showLoading &&
                    <div className='text-center mt-10'>
                        <Atom color="#32cd32" size="large" text="Please Wait" />
                    </div>
                }


                {/* The content will appear after specific time */}
                {
                    !showLoading &&
                    <>
                        <h1 className='text-center mt-4 font-bold text-gray-800 md:text-2xl'>Our Products</h1>
                        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 p-8'>
                            {
                                // To present the products
                                products.map((product) => {
                                    return (
                                        <div key={product.id} className='flex flex-col items-center justify-center gap-3.5 p-2 rounded-4xl border-2'>
                                            <h2 className='tracking-wide text-2xl text-gray-800'>{product.name}</h2>
                                            <h4 className='text-[20px]'>{product.price}$</h4>
                                            <img className='w-37.5 rounded-2xl h-37.5 border' src={product.img} alt="" />
                                            <button className='bg-gray-500 p-3 rounded-2xl text-2xl cursor-pointer'
                                                onClick={() => {
                                                    // To add the product to cart
                                                    addToCart(product)
                                                }}>
                                                Add To Cart
                                            </button>
                                        </div>
                                    )
                                })
                            }
                        </div>
                    </>
                }


            </div>
        </>
    )
}

export default Home