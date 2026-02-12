import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Form, ListGroup } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import api from '../services/api';

// Initialize Stripe
const stripePromise = loadStripe(process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY || 'pk_test_...'); // Replace with your publishable key

const CheckoutForm = ({ cart, shippingAddress, totalAmount }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [error, setError] = useState('');
  const [processing, setProcessing] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setProcessing(true);

    try {
      // Create payment intent
      const response = await api.post('/payment/create-payment-intent', {
        amount: totalAmount,
      });

      const { clientSecret } = response.data;

      // Confirm payment
      const result = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: elements.getElement(CardElement),
        },
      });

      if (result.error) {
        setError(result.error.message);
      } else {
        // Payment succeeded, create order
        const orderData = {
          products: cart.products.map(item => ({
            productId: item.productId._id,
            quantity: item.quantity,
            price: item.productId.price,
          })),
          totalPrice: totalAmount,
          shippingAddress,
        };

        await api.post('/payment/confirm-payment', {
          paymentIntentId: result.paymentIntent.id,
          orderData,
        });

        navigate('/profile');
      }
    } catch (error) {
      setError('Payment failed. Please try again.');
      console.error('Error processing payment:', error);
    }

    setProcessing(false);
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Form.Group className="mb-3">
        <Form.Label>Card Information</Form.Label>
        <CardElement
          options={{
            style: {
              base: {
                fontSize: '16px',
                color: '#424770',
                '::placeholder': {
                  color: '#aab7c4',
                },
              },
              invalid: {
                color: '#9e2146',
              },
            },
          }}
        />
      </Form.Group>
      {error && <div className="alert alert-danger">{error}</div>}
      <Button type="submit" variant="primary" disabled={!stripe || processing}>
        {processing ? 'Processing...' : `Pay $${totalAmount.toFixed(2)}`}
      </Button>
    </Form>
  );
};

const Checkout = () => {
  const [cart, setCart] = useState({ products: [] });
  const [shippingAddress, setShippingAddress] = useState('');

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

  const totalPrice = cart.products.reduce((total, item) => {
    return total + (item.productId.price * item.quantity);
  }, 0);

  return (
    <Container>
      <h1 className="my-4">Checkout</h1>
      <Row>
        <Col md={8}>
          <Card>
            <Card.Body>
              <Card.Title>Order Summary</Card.Title>
              <ListGroup variant="flush">
                {cart.products.map(item => (
                  <ListGroup.Item key={item.productId._id}>
                    <Row>
                      <Col md={8}>
                        <h6>{item.productId.name}</h6>
                        <p>Quantity: {item.quantity}</p>
                      </Col>
                      <Col md={4}>
                        <p>${(item.productId.price * item.quantity).toFixed(2)}</p>
                      </Col>
                    </Row>
                  </ListGroup.Item>
                ))}
              </ListGroup>
              <Card.Text className="mt-3">
                <strong>Total: ${totalPrice.toFixed(2)}</strong>
              </Card.Text>
            </Card.Body>
          </Card>
          <Card className="mt-3">
            <Card.Body>
              <Card.Title>Shipping Information</Card.Title>
              <Form.Group className="mb-3">
                <Form.Label>Shipping Address</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  value={shippingAddress}
                  onChange={(e) => setShippingAddress(e.target.value)}
                  required
                />
              </Form.Group>
            </Card.Body>
          </Card>
          <Card className="mt-3">
            <Card.Body>
              <Card.Title>Payment Information</Card.Title>
              <Elements stripe={stripePromise}>
                <CheckoutForm
                  cart={cart}
                  shippingAddress={shippingAddress}
                  totalAmount={totalPrice}
                />
              </Elements>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Checkout;
