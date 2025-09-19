import React from 'react'
import Header from './Header'
import { Button, Card, Table } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { decrementProQuantity, deleteFromCart, emptyCart, incrementProQuantity, totalPrice } from '../src/Redux/slices/cartSlice'


function Cart() {
  const cart = useSelector(state => state.cartReducer);
  const dispatch = useDispatch()
  const removeCart = (product) => {
    dispatch(deleteFromCart(product.id))

  }
  const handleDecrement = (product) => {
    // const product=cart.find(pro=>pro.id==pid)
    if (product.quantity > 1) {
      dispatch(decrementProQuantity(product))
    }
    else {
      dispatch(deleteFromCart(product.id))

    }
  }
  const checkOut=()=>{
    alert("your order successfully ....")
    dispatch(emptyCart())
  }
  
  
  return (
    <>

      <Header />
      {
        cart.length > 0 ?
          <div className='row'>
            <div className='col-8'>
              <h2 className='text-success fw-bold mt-3' style={{ fontFamily: 'Playfair Display', marginLeft: '550px' }}>  Cart Summary</h2>
              <div>

                <Card className='ps-2 m-3'>
                  <table>
                    <thead>
                      <tr >
                        <th className='p-5'>#</th>
                        <th className='p-5'>Title</th>
                        <th className='p-5'>image</th>
                        <th className='p-5'>Qantity</th>
                        <th className='p-5'>price</th>
                        <th className='p-5'>...</th>
                      </tr>
                    </thead>
                    {
                      cart.map((pro, index) => (
                        <tbody>
                          <tr>

                            <td className='p-5'>{index + 1}</td>
                            <td className='p-5'>{pro.name} </td>
                            <td className='p-5'><img style={{ height: '50px' }} src={pro.thumbnail} alt="" /></td>
                            <td className='p-4'><button onClick={() => dispatch(handleDecrement(pro))} >-</button><button>{pro.quantity}</button><button onClick={() => dispatch(incrementProQuantity(pro))}>+</button></td>
                            <td className='p-5'>{pro.totalprice}</td>
                            <td className='p-5'><i onClick={() => dispatch(removeCart(pro))} class="fa-solid fa-trash"></i></td>

                          </tr>
                        </tbody>
                      ))}
                  </table>
                </Card>

              </div>
              <div className='m-2 p-2'>
                <button className='btn btn-warning ps-3' onClick={() => dispatch(emptyCart())}>Empty Cart</button>
                <Link to={'/'}>      <button className='btn btn-warning ps-3 m-4'>Shop More</button>
                </Link>
              </div>
            </div>
            <div className='col-4  ps-3' style={{ marginTop: '80px ' }}>
              <Card style={{ height: '13rem', width: '20rem', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}>
                <Card.Body>
                  <h3>Total Item: <span className='text-danger'>{cart.length}</span></h3>
                  <h2> Total Price:  <span className='text-danger'>{cart.reduce((sum,p)=>sum+p.totalprice,0)}</span></h2> 
                  <button onClick={checkOut} className='btn text-dark m-5 ps-2' style={{ backgroundColor: "#f8a90bff" }}>checkout</button>
                </Card.Body>
              </Card>
            </div>
          </div>
          :
          <div>
            <img style={{ height: '450px', width: '400px', marginLeft: '400px' }} src="https://static.vecteezy.com/system/resources/previews/005/006/007/non_2x/no-item-in-the-shopping-cart-click-to-go-shopping-now-concept-illustration-flat-design-eps10-modern-graphic-element-for-landing-page-empty-state-ui-infographic-icon-vector.jpg" alt="" />
            <h3 style={{ fontFamily: 'dancingscript', color: 'blue', marginLeft: '430px' }}> Your Cart is currently Empty </h3>
            <Link to='/'>
              <button className='btn btn-success mt-3 my-3' style={{ marginLeft: '530px' }} >Shop Now</button>
            </Link>
          </div>}
    </>
  )
}

export default Cart