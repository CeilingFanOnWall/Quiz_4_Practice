import React from 'react';
import Product from '../components/Product';
import { Row, Col } from 'react-bootstrap';

import { useEffect, useState } from 'react';
import axios from 'axios';

import { useSelector, useDispatch } from 'react-redux';
import { listProducts } from '../actions/productActions.jsx';

import Loader from '../components/Loader';
import Message from '../components/Message.jsx';

function Homescreen() {
    
  const apiUrl = process.env.REACT_APP_API_URL;
  console.log(apiUrl);

  const dispatch = useDispatch();
  const productList = useSelector(state => state.productList);
  const { loading, error, products } = productList;
  useEffect(() => {
    dispatch(listProducts());
  }, []);

  return (
    <div>
      <h1>Latest Feet (Currently not Feet)</h1>
      {loading ? (<Loader />) : error ? (<Message variant="danger">{error}</Message>) : (
      <Row>
        {products.map(product => (
            <Col key={product._id} sm={12} md={6} lg={4} xl={3}>
              <Product product={product} />
            </Col>
        ))}
      </Row>
      )}
    </div>
  )
}

export default Homescreen
