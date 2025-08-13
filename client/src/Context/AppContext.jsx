import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { dummyProducts } from "../assets/assets";
import toast from "react-hot-toast";
import axios from 'axios';

axios.defaults.withCredentials = true;
axios.defaults.baseURL = import.meta.env.VITE_BACKEND_URL;



const AppContext = createContext();

const AppContextProvider = ({ children }) => {
  const currency = import.meta.env.VITE_CURRENCY;

  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [isSeller, setIsSeller] = useState(false);
  const [showUserLogin, setShowUserLogin] = useState(false);
  const [products, setProducts] = useState([]);
  const [searchResult, setSearchResult] = useState({});
  const [cartItems, setCartItems] = useState({});
  const [loadingSeller, setLoadingSeller] = useState(true);


  //fetch seller status
  const fetchSeller = async () => {
    try{
      const {data} = await axios.get('/api/seller/is-auth')
      if(data.success){
        setIsSeller(true)
      } else{
      setIsSeller(false)
      }
    } catch(error){
      setIsSeller(false)
    } finally {
      setLoadingSeller(false); 
    }
    
  }

  //fetch user auth status, user data and cart items

  const fetchUser = async () => {
    try{
      const {data} = await axios.get('/api/user/is-auth');
      if(data.success){
        setUser(data.user)
        setCartItems(data.user.cartItems)
      } else {
        setUser(null);
        setCartItems({});
      }
    } catch(error){
        setUser(null)
    }
  }

  // Fetch all products
  const getProducts = async () => {
    try{
      const {data} = await axios.get('/api/product/list')
      if(data.success){
        setProducts(data.products)
      } else{
        toast.error(data.message)
      }
    } catch(error){
        toast.error(error.message)
    }
    
  };

  // Add product to cart
  const addToCart = (itemId) => {
    const cartData = structuredClone(cartItems);
    cartData[itemId] = (cartData[itemId] || 0) + 1;
    setCartItems(cartData);
    toast.success("Added to Cart");
  };

  // Update item quantity in cart
  const updateCartItem = (itemId, quantity) => {
    const cartData = structuredClone(cartItems);
    cartData[itemId] = quantity;
    setCartItems(cartData);
    toast.success("Cart is Updated");
  };

  // Remove item from cart
  const removeFromCart = (itemId) => {
    const cartData = structuredClone(cartItems);
    if (cartData[itemId]) {
      cartData[itemId] -= 1;
      if (cartData[itemId] === 0) {
        delete cartData[itemId];
      }
    }
    setCartItems(cartData);
    toast.success("Removed from cart");
  };

  // Total items in cart
  const getCartCount = () => {
    return Object.values(cartItems).reduce((acc, val) => acc + val, 0);
  };

  // Total cart amount
  const getCartAmount = () => {
    let totalAmount = 0;
    for (const itemId in cartItems) {
      const itemInfo = products.find((p) => p._id === itemId);
      if (itemInfo && cartItems[itemId] > 0) {
        totalAmount += itemInfo.offerPrice * cartItems[itemId];
      }
    }
    return Math.floor(totalAmount * 100) / 100;
  };


  const axiosInstance = axios.create({
    baseURL: 'http://localhost:4000', // or your backend URL
    withCredentials: true
  });
  
  useEffect(() => {
    fetchSeller();
    getProducts();
    fetchUser();
  }, []);

  
  //update db cart items in mongodb
  useEffect(() => {
      const updateCart = async () => {
        try{ 
          const {data} = await axios.post('/api/cart/update',{cartItems})

          if(!data.success){
            toast.error(data.message)
          }
        } catch(error){
          toast.error(error.message)
        }
      }
      if(user){
        updateCart();
      }
  }, [cartItems]);

  const value = {
    navigate,
    user,
    setUser,
    isSeller,
    setIsSeller,
    showUserLogin,
    setShowUserLogin,
    products,
    currency,
    addToCart,
    cartItems,
    setCartItems,
    updateCartItem,
    removeFromCart,
    searchResult,
    setSearchResult,
    getCartCount,
    getCartAmount,
    axios,
    loadingSeller,
    getProducts
  };
 
  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

// Custom hook
const useAppContext = () => useContext(AppContext);

export { AppContext, AppContextProvider, useAppContext };
