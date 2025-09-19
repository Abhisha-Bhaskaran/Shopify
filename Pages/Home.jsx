import React, { useEffect } from 'react'
import Header from '../Components/Header'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../src/Redux/slices/productSlice';
import { Col, Row, Spinner } from 'react-bootstrap';

function Home() {
  const dispatch = useDispatch()
  const { allProduct, loading, error } = useSelector(state => state.productReducer);
  console.log(allProduct, loading, error);


  useEffect(() => {
    dispatch(fetchProducts())
  }, [])
  return (

    <div>
      <Header innerText={true} />
       {
        loading ? (
          <div className='text-center mt-5'>
            <Spinner animation="border" role="status">
              <span className="visually-hidden">Loading...</span>
            </Spinner>
          </div>
        ) : (
          <div className='mt-5'>
            {
              allProduct.length > 0 ? (
                <Row className='justify-content-center'>
                  {
                    allProduct.map(pro => (
                      <Col key={pro.id} xl={3} lg={4} md={6} xs={12}>
                        <Card className='m-3' style={{ width: '15rem' }}>
                          <Card.Img variant="top" src={pro.thumbnail} />
                          <Card.Body style={{ textAlign: "center" }}>
                            <Card.Title style={{ color: "#06066ada" }}>{pro.title}</Card.Title>
                            <Link to={`/View/product/${pro.id}`} className='text-dark text-decoration-none'>
                              <Button style={{ backgroundColor: "#04042dda" }} className='text-light'>
                                View More
                              </Button>
                            </Link>
                          </Card.Body>
                        </Card>
                      </Col>
                    ))
                  }
                </Row>
              ) : (
                <div className='text-danger fw-bold text-center'>
                  <h1>No products found</h1>
                </div>
              )
            }
          </div>
        )
      }
    </div>
  )
}

export default Home




