
import Cart from '../Components/Cart'
import Footer from '../Components/Footer'
import Header from '../Components/Header'
import View from '../Components/View'
import Wishlist from '../Components/Wishlist'
import Home from '../Pages/Home'
import  {Routes, Route, Navigate } from 'react-router-dom'


function App() {

  return (
    <>
       <Routes>
        
      <Route path='/' element={<Home/>}/>
      <Route path='/cart' element={<Cart/>}/>
      <Route path='/Wishlist' element={<Wishlist/>}/>
       <Route path='/View/product/:id' element={<View/>}/>
       <Route path='/*' element={<Navigate to={'/'}/>}/>
     
    </Routes>
    <Footer/>

     
    </>
  )
}

export default App
