import React from 'react';
import Rating from './Rating';
import { Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function Product({product}) {
  return (
    <Card className='my-3 p-3 rounded'>
        <Card.Body>
            <Link to={`/product/${product._id}`}>
              <Card.Img src={product.image} variant='top' className='center py-3'/>
              <Card.Title as='div'><strong>{product.name}</strong></Card.Title>
            </Link>
            <Card.Text as='h3' style={{ color: '#112d49' }}>${product.price}</Card.Text>
            <Rating value={product.rating} text={`${product.numReviews} reviews`} />
        </Card.Body>
      <Button variant='primary'>Add to Cart</Button>
    </Card>   
  )
}

export default Product
