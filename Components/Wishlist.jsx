import React from 'react'
import { Button, Card, Col, Row } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import Header from './Header';
import { deleteFromWhishlist } from '../src/Redux/slices/whishlistSlice';
import { addToCart } from '../src/Redux/slices/cartSlice';
import { Link } from 'react-router-dom';

function Wishlist() {
  const whishlist = useSelector(state => state.whishlistReducer);
  const dispatch=useDispatch()
  const handleCart=(product)=>{
    dispatch(addToCart(product))
    dispatch(deleteFromWhishlist(product.id))
  }
  const handleQuantity=(product)=>{
    if(product.quantity==1){
      
    }
  }

  
  return (
    <>
    <Header/>
    <div className='container' >
      <h1 className=' mt-4' style={{marginLeft:"450px", fontFamily:'monospace', color: "#250253ff" }}> Whishlist</h1>
      {
        whishlist.length>0?
    <Row className='m-5 de-flex justify-content-center'>
      {
        whishlist.map(pro=>(
          <Col lg={3} md={6} sm={12}>
          <Card style={{ width: '15rem', height: '23rem' }}>

        < Card.Body> <img style={{ height: "13rem" }} src={pro.thumbnail} alt="" />
          
           <Card.Title className='mt-2' style={{color: "#270f0fff"}}>{pro.title}</Card.Title>
          <div className='d-flex'>
            <i onClick={()=>dispatch(deleteFromWhishlist(pro.id))} class="fa-solid fa-heart-circle-minus m-4 " style={{ fontSize: '20px', color:"#f72a45da"}}></i>
            <i  onClick={()=>handleCart(pro)} class="fa-solid fa-cart-shopping  m-4" style={{ fontSize: '20px',color:"#0aa951da" }}></i>


          </div>
        </Card.Body>

      </Card>
      </Col>
        ))
      }
      
    </Row>
    :
    <div className=' m-3 p-5 justify-content-center'>
      <img style={{marginLeft:'330px', width:'300px'}} src="https://cdni.iconscout.com/illustration/premium/thumb/empty-wishlist-illustration-svg-download-png-9824478.png" alt="" />

       <h3 style={{fontFamily:'dancingscript',color:'blue' ,marginLeft:'280px'}}> Your wishlist is currently Empty </h3>
               <Link to='/'>
              <button className='btn btn-success mt-3 my-3' style={{marginLeft:'420px'}} >Shop Now</button>
            </Link>
    </div>
}
    </div>
    </>
  )
}

export default Wishlist