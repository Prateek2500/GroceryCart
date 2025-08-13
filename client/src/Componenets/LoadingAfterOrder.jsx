import React, { useEffect } from 'react'
import { useAppContext } from '../Context/AppContext'
import { useLocation } from 'react-router-dom'

const LoadingAfterOrder = () => {
    const {navigate} = useAppContext()
    let {search} = useLocation()
    const query = new URLSearchParams(search)
    const nextURL= query.get('next');

    useEffect(()=>{
        if(nextURL){
            setTimeout(()=>{
                navigate(`/${nextURL}`)
            }, 5000)
        }
    },[nextURL])

  return (
    <div className='flex justify-center items-center h-screen'>
        <div className='animate-spin rounded-full h-24 w-24 border-4 border-gray-300 border-t-primary'></div>
        <h1>Thank You for your patience</h1>
    </div>
  )
}

export default LoadingAfterOrder
