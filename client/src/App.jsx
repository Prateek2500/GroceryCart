import React from 'react'
import Navbar from './Componenets/Navbar'
import { Route,Routes, useLocation } from 'react-router-dom'
import Home from './Pages/Home'
import {Toaster} from 'react-hot-toast'
import Footer from './Componenets/Footer'
import { useAppContext } from './Context/AppContext'
import LoginForm from './Componenets/LoginForm'
import Products from './Pages/Products'
import CategoryProd from './Pages/CategoryProd';
import ProductDetails from './Pages/ProductDetails'
import Cart from './Pages/Cart'
import AddressAdd from './Pages/AddressAdd'
import Orders from './Pages/Orders'
import SellerLogin from './Componenets/SellerComponents/SellerLogin'
import SellerLayout from './Pages/SellerPages/SellerLayout'
import AddProduct from './Pages/SellerPages/AddProduct'
import ProdList from './Pages/SellerPages/ProdList'
import SellerOrders from './Pages/SellerPages/SellerOrders'
import LoadingAfterOrder from './Componenets/LoadingAfterOrder'
const App = () => {

  const isSellerPath=useLocation().pathname.includes("seller");
  const {showUserLogin, isSeller}=useAppContext()
  return (
    <div className='text-default min-h-screen text-gray-700 bg-white'>
      {isSellerPath ? null : <Navbar />}
      {showUserLogin ? <LoginForm /> : null}

      <Toaster />

      <div className={`${isSellerPath ? "" : "px-6 md:px-16 lg:px-24 xl:px-32"}`}>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path="/products" element={<Products />} />
          <Route path="/products/:category" element={<CategoryProd />} />
          <Route path="/products/:category/:id" element={<ProductDetails />} />
          <Route path="/cart" element={<Cart/>} />
          <Route path="/add-address" element={<AddressAdd/>} />
          <Route path="/my-orders" element={<Orders/>} />
          <Route path="/loader" element={<LoadingAfterOrder/>} />

          <Route path='/seller' element={isSeller ? <SellerLayout/> : <SellerLogin/>}>
            <Route index element={isSeller ? <AddProduct/> : null}/>
            <Route path='product-list' element={<ProdList/>}/>
            <Route path='orders' element={<SellerOrders/>}/>
          </Route>

          

        </Routes>
      </div>
      {!isSellerPath && <Footer/>}
    </div>
  )
}

export default App
