import React from 'react'
import Badge from 'react-bootstrap/Badge';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Link } from 'react-router-dom';
import { searchProduct } from '../src/Redux/slices/productSlice';
import { useDispatch, useSelector } from 'react-redux';
import Cart from './Cart';


function Header({innerText}) {
  const dispatch=useDispatch()
  const wishlist=useSelector(state=>state.whishlistReducer)
  const cart=useSelector(state=>state.cartReducer)
  return (
    
    <div>
      <Navbar expand="lg" className="head" style={{backgroundColor:"#010620da"}}>
      <Container fluid>
        {/* <i class="fa-solid fa-house text-light"></i> */}
        <img style={{width:"50px"}} src="https://png.pngtree.com/png-vector/20220601/ourmid/pngtree-shop-logo-design-with-a-handshake-in-bag-png-image_4749125.png" alt="" />
        <Navbar.Brand href="#" className='text-light ps-3 fw-bold' style={{fontFamily:'dancing script',fontSize:'30px' }}>Shopify</Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll">
          <Nav
            className="me-auto my-2 my-lg-0"
            style={{ maxHeight: '100px' }}
            navbarScroll
          >
          
          </Nav>
          
           <div className='pt-3' style={{marginLeft:"11rem"}}>
              {innerText && <input onChange={(e)=>dispatch(searchProduct(e.target.value.toLowerCase()))}  className='form-control' style={{width:"20rem"}} type="text" placeholder='Search here' />}
           </div>
           
         <div >
           <Link className='ps-2 m-2' to={"/Wishlist"}> <i class="fa-solid fa-heart text-danger"></i>
          <Badge  style={{fontSize:'8px',backgroundColor:'lime'}}>{wishlist.length}</Badge></Link>
          <Link className='ps-2 m-2' to={"/Cart"}><i class="fa-solid fa-cart-shopping " style={{color:"#35a406ff"}}></i>
          <Badge style={{fontSize:'8px'}}>{cart.length}</Badge>
</Link>
         </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
    </div>
  )
}

export default Header