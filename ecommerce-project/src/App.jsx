import { Routes,Route } from 'react-router';
import './App.css'
import { CheckoutPage } from './pages/checkout/CheckoutPage';
import { OrdersPage } from './pages/orders/OrdersPage';
import { HomePage } from './pages/Home/HomePage';
import { TrackingPage } from './pages/TrackingPage';
import { useEffect,useState } from 'react';
import axios from 'axios';


function App() {
    const[cart,setCart]=useState([]);
       const loadCart=async ()=>{
       const response=await axios.get('/api/cart-items?expand=product');
       setCart(response.data);
        }
      useEffect(()=>{

     
        loadCart();
        // axios.get('/api/cart-items?expand=product')
        //           .then((response)=>{
        //             setCart(response.data);
        //           })
      },[])
      

  return (
   <>
   <Routes>
    
<Route index element={ <HomePage cart={cart} loadCart={loadCart} />} />


<Route path="checkout" element={<CheckoutPage cart={cart} loadCart={loadCart}/>}/>
<Route path="orders" element={<OrdersPage cart={cart}/>}/>
<Route path="tracking" element={<TrackingPage/>}/>




   </Routes>
  
   </>
  );
}

export default App
