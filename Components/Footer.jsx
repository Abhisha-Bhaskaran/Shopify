import React from 'react'
import { Link } from 'react-router-dom'


function Footers() {
  return (
    <div style={{backgroundColor:"#010128da"}} className='footer'>
      <div className='row'>
         <div className="col-lg-3 mt-4 m-3">
          <h4 className='text-light'>Fashion Store</h4>
          <p className='d-block text-light'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequuntur molestiae ipsum,<br /> quos aut veniam enim provident deserunt dicta, id dolores inventore numquam accusantium ex minus. Quidem dolor ipsa excepturi optio?</p>
         </div>
         <div className="col-lg-2 mt-4 m-4">
          <h4 className='text-light'>Links </h4>
          {/* <Link className='text-decoration-none' to={'/'}>Landing</Link><br /> */}
           <Link  className='text-decoration-none text-light'  to={'/Home'}>Home</Link> <br />
          <Link  className='text-decoration-none text-light'  to={'/Cart'}>Cart</Link> <br />
          <Link  className='text-decoration-none text-light'  to={'/Wishlist'}>Wishlist</Link> <br />


         </div>
         <div className="col-lg-2 mt-4">
          <h4 className='text-light'>Guides</h4>
          <Link  className='text-decoration-none text-light '  to={'/'}>React</Link> <br />
         <Link className='text-decoration-none text-light'  to={'/'}>Reactrouter</Link> <br />
          <Link  className='text-decoration-none text-light' to={'/'}>ReactBootstrap</Link>

         </div>
         <div className="col-lg-3 mt-4 ">
          <h4 className='text-light'>Contact Us</h4> 

          <div className='d-flex '>
            <input type="text"  className='form-control' placeholder='Enter email'/><button className='btn' style={{background:'red'}}><i className='fa-solid fa-arrow-right'></i></button></div>
            <div className='d-flex mt-3'>
          <i className='fa-brands fa-github text-primary fa-xl me-3 text-light'></i>
          <i className='fa-brands fa-facebook fa-xl me-3 text-light'></i>
          <i className='fa-brands fa-twitter fa-xl me-3 text-light'></i>
          <i className='fa-brands fa-instagram fa-xl me-3 text-light'></i>
          <i className='fa-brands fa-phone fa-xl me-3 text-light'></i>
          
         </div>
         </div>
         
      </div>
    </div>
  )
}

export default Footers