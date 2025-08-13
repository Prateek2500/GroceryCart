import React, { useEffect, useState } from 'react';
import { useAppContext } from '../Context/AppContext';
import ProductCard from '../Componenets/ProductCard';


const Products = () => {
    const { products, searchResult } = useAppContext();
    const [filteredProducts, setFilterProducts] = useState([]);  // Correct use of useState

    useEffect(() => {
        if (searchResult && searchResult.length > 0) {
            // Filter products based on search result
            setFilterProducts(
                products.filter(product =>
                    product.name.toLowerCase().includes(searchResult.toLowerCase())
                )
            );
        } else {
            // If no search result, show all products
            setFilterProducts(products);
        }
    }, [products, searchResult]);

    return (
        <div className='mt-16 flex flex-col'>
            <div className='flex flex-col items-end w-max'>
                <p className='text-2xl font-medium'>ALL PRODUCTS</p>
                <div className='w-16 h-0.5 bg-primary rounded-full'></div>
            </div>

            <div className='grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'>
                {filteredProducts
                    .filter(product => product.inStock)  // Check inStock for each filtered product
                    .map((product, index) => (
                        <ProductCard key={index} product={product} />
                    ))
                }
            </div>
        </div>
    );
}

export default Products;
