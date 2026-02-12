import React from 'react';
import { Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
  return (
    <Card className="h-100">
      <Card.Img variant="top" src={product.image} alt={product.name} />
      <Card.Body className="d-flex flex-column">
        <Card.Title>{product.name}</Card.Title>
        <Card.Text>{product.description}</Card.Text>
        <Card.Text className="mt-auto">
          <strong>${product.price}</strong>
        </Card.Text>
        <Button as={Link} to={`/products/${product._id}`} variant="primary">
          View Details
        </Button>
      </Card.Body>
    </Card>
  );
};

export default ProductCard;
