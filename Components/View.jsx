import React, { useEffect, useState } from 'react'
import Header from './Header'
import { Badge } from 'react-bootstrap'
import Card from 'react-bootstrap/Card';
import { useParams } from 'react-router-dom';
import { addToWhishlist } from '../src/Redux/slices/whishlistSlice';
import { useDispatch } from 'react-redux';
import { addToCart } from '../src/Redux/slices/cartSlice';



function View() {
  const dispatch = useDispatch()
  // const dispatch=useDispatch()

  const { id } = useParams()
  console.log(id);
  const [product, setProduct] = useState({})
  console.log(product);

  useEffect(() => {
    if (localStorage.getItem("products")) {
      const products = JSON.parse(localStorage.getItem("products"))
      setProduct(products.find(pro => pro.id == id))
      console.log(products);

    }
  }, [])


  return (
    <>
      <Header />

      <div>

        <div className='row d-flex'>

          <div className='col-lg-4 ps-5 pt-5'>
            <Card style={{ width: '20rem', height: '25rem', boxShadow: '0 4px 12px rgba(0,0,0,0.10)' }} >

              <img className='m-3' style={{ height: "23rem", boxShadow: '0 4px 12px rgba(0,0,0,1.09)' }} src={product.thumbnail} alt="" />


              {/* <div className='d-flex'>     
                <i class="fa-solid fa-hand-holding-heart m-5 text-danger" style={{fontSize:'25px'}}></i>                      
            <i class="fa-solid fa-cart-shopping text-success m-5 ps-5 "style={{fontSize:'25px'}}></i>


               </div> */}


            </Card>
          </div>
          <div style={{ height: "100vh", width: "40%" }}>
            <div style={{ marginTop: "5.5rem" }}>
              <h3 style={{ fontSize: "0.85rem", color: "#270f0fff" }}>Product id:1</h3>
              <h1 style={{ fontFamily: "Playfair Display", fontWeight: "bold", color: "#270f0fff", fontSize: "2.2rem", margin: "0.5rem 0" }}>{product.title}</h1>
              <h2 style={{ fontSize: "1.5rem", fontFamily: "Playfair Display", color: "#1b1b20ff" }}> &#8377;{product.price}</h2>
              <p className='mt-2' style={{ fontFamily: "Lora", lineHeight: "1.5", textAlign: "justify", color: "#555555", fontSize: "1rem" }}>{product.description}</p>
              <button className='btn  mt-2 ' onClick={() => dispatch(addToCart(product))}><i
                style={{ color: "#1b5303ff", fontSize: "1.4rem" }} class="fa-solid fa-cart-shopping"></i><h6 style={{ display: "inline" }}><Badge bg="secondary" style={{
                  fontSize: "0.6rem",   // smaller text
                  padding: "2px 5px",   // tighter padding
                  borderRadius: "50%",  // round shape
                }}>+</Badge></h6></button>
              <button className='btn  mt-2' onClick={() => dispatch(addToWhishlist(product))} ><i
                style={{ color: "#9e0221ff", fontSize: "1.4rem" }} class="fa-solid fa-heart"></i><h6 style={{ display: "inline" }}><Badge bg="secondary" style={{
                  fontSize: "0.6rem",   // smaller text
                  padding: "2px 5px",   // tighter padding
                  borderRadius: "50%",  // round shape
                }}>+</Badge></h6></button>

            </div>
          </div>

        </div>
      </div>

    </>
  )
}

export default View