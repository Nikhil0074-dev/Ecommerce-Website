import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, ListGroup } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import api from '../services/api';

const Cart = () => {
  const [cart, setCart] = useState({ products: [] });

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      const response = await api.get('/cart');
      setCart(response.data);
    } catch (error) {
      console.error('Error fetching cart:', error);
    }
  };

  const updateQuantity = async (productId, quantity) => {
    try {
      await api.put('/cart', { productId, quantity });
      fetchCart();
    } catch (error) {
      console.error('Error updating cart:', error);
    }
  };

  const removeFromCart = async (productId) => {
    try {
      await api.delete('/cart', { data: { productId } });
      fetchCart();
    } catch (error) {
      console.error('Error removing from cart:', error);
    }
  };

  const totalPrice = cart.products.reduce((total, item) => {
    return total + (item.productId.price * item.quantity);
  }, 0);

  return (
    <Container>
      <h1 className="my-4">Shopping Cart</h1>
      {cart.products.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <Row>
          <Col md={8}>
            <ListGroup variant="flush">
              {cart.products.map(item => (
                <ListGroup.Item key={item.productId._id}>
                  <Row>
                    <Col md={2}>
                      <img src={item.productId.image} alt={item.productId.name} className="img-fluid" />
                    </Col>
                    <Col md={4}>
                      <h5>{item.productId.name}</h5>
                      <p>{item.productId.description}</p>
                    </Col>
                    <Col md={2}>
                      <p>${item.productId.price}</p>
                    </Col>
                    <Col md={2}>
                      <input
                        type="number"
                        min="1"
                        value={item.quantity}
                        onChange={(e) => updateQuantity(item.productId._id, parseInt(e.target.value))}
                        className="form-control"
                      />
                    </Col>
                    <Col md={2}>
                      <Button variant="danger" onClick={() => removeFromCart(item.productId._id)}>
                        Remove
                      </Button>
                    </Col>
                  </Row>
                </ListGroup.Item>
              ))}
            </ListGroup>
          </Col>
          <Col md={4}>
            <Card>
              <Card.Body>
                <Card.Title>Order Summary</Card.Title>
                <Card.Text>
                  Total: ${totalPrice.toFixed(2)}
                </Card.Text>
                <Button as={Link} to="/checkout" variant="primary" className="w-100">
                  Proceed to Checkout
                </Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      )}
    </Container>
  );
};

export default Cart;
