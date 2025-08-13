import React from 'react'
import { useAppContext } from '../Context/AppContext'
import { useParams } from 'react-router-dom'
import { categories } from '../assets/assets'
import ProductCard from '../Componenets/ProductCard'

const CategoryProd = () => {
    const {products}=useAppContext()
    const {category}=useParams()

    const searchCategory=categories.find((item)=>item.path.toLowerCase()===category)

    const filteredProducts = products.filter((product)=>product.category.toLowerCase()===category)
  
    return ( 
    <div>
      {searchCategory && (
        <div>
            <p className='text-2xl font-medium'>{searchCategory.text.toUpperCase()}</p>
        </div>
      )}

      {filteredProducts.length > 0 ? (
        <div className='grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'>
            {filteredProducts.map((product)=>(
                <ProductCard key={product._id} product={product} />
            ))}
        </div>
      ) : (
        <div>
            <p>No Products found</p>
        </div>
      )
      }
    </div>
  )
}

export default CategoryProd;
