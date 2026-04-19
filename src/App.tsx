import { Route, Routes } from "react-router-dom"
import HomePage from "./pages/Home"
import CartPage from "./pages/Cart"
import CheckoutPage from "./pages/Checkout"
import Header from "./components/header"
import Footer from "./components/footer"
import { useState } from "react"
import Image1 from "./Images/t-shirt.jpeg"
import Image2 from "./Images/Jeans.jpeg"
import Image3 from "./Images/Shoes.jpeg"
import Image4 from "./Images/Jacket.jpeg"


interface Product{
  id: number,
  name: string,
  price: number,
  img: string
}

interface ProductInCart{
  id: number,
  name: string,
  price: number,
  img: string,
  quantity: number
}

function App() {

  const [products] = useState<Product[]>([
    {
      id: 1,
      name: "T-shirt",
      price: 15,
      img: Image1
    },
    {
      id: 2,
      name: "Jacket",
      price: 50,
      img: Image4
    },
    {
      id: 3,
      name: "Jeans",
      price: 20,
      img: Image2
    },
    {
      id: 4,
      name: "Shoes",
      price: 30,
      img: Image3
    }
  ])

  const [cartItems , setCartItems] = useState<ProductInCart[]>([])

  return (
    <>
      <Header cartItems={cartItems}/>
      <Routes>
        <Route path="/" element={<HomePage products = {products} cartItems={cartItems} setCartItems={setCartItems}/>}/>
        <Route path="/cart" element={<CartPage cartItems = {cartItems}/>}/>
        <Route path="/checkout" element={<CheckoutPage setCartItems={setCartItems}/>}/>
      </Routes>
      <Footer/>
    </>
  )
}

export default App
