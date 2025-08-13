import React, { useEffect, useState } from 'react'
import { useAppContext } from '../Context/AppContext'
import { assets } from '../assets/assets'

const Orders = () => {
    const [myOrders,setMyOrders]=useState([])
    const {currency,axios,user}=useAppContext()


    const fetchOrders = async ()=>{
        try{
             const {data} = await axios.post('api/order/user', { userId: user._id });
            if(data.success){
                setMyOrders(data.orders)
            }
        } catch(error){
            toast.error(error.message)
        }
    }
    

    useEffect(()=>{
        if(user){
            fetchOrders()
        }
    },[user])

  return (
    <div className='mt-16 pb-16'>
        <div>
            <p className='text-2xl font-medium'>MY ORDERS</p>
        </div>
        
        {myOrders.map((order,index)=>(
            <div key={index} className='border border-gray-300 rounded-lg mb-10 p-4 py-5 max-w-4xl'>
                <p className='flex justify-between md:items-center text-gray-400 md:font-medium max-md:flex-col'>
                    <span>OrderId: {order._id}</span>
                    <span>Payment: {order.paymentType}</span>
                    <span>Total Amount: {currency}{order.amount}</span>
                </p>

                {order.items.map((item,index)=>(
                    <div key={index}
                    className={`relative bg-white text-gray ${order.items.length !== index + 1 && "border-b"} border-gray flex flex-col md:flex-row md:items-center justify-between p-4 py-5 md:gap-16 w-full max-w-4xl`}>

                        <div className='flex items-center mb-4 md:mb-0'>
                            <div className='bg-primary p-4 rounded'>
                                <img src={item.product.image[0]} alt="" className='h-15 w-15' />
                            </div>
                            <div className='ml-4'>
                                <h2 className='text-xl font-medium text-gray'>{item.product.name}</h2>
                                <p>Category: {item.product.category}</p>
                            </div>
                        </div>


                        <div>
                           <p>Quantity: {item.quantity || "1"}</p> 
                           <p>Status: {item.status}</p> 
                           <p>Date: {new Date(order.createdAt).toLocaleDateString()}</p> 
                        </div>
                        <p className='text-primary text-lg font-medium'>
                            Amount: {currency}{item.product.offerPrice * item.quantity}
                        </p>

                    </div>

                ))}
            </div>
        ))}


    </div>
  )
}

export default Orders
