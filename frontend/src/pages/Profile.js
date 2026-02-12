import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, ListGroup } from 'react-bootstrap';
import api from '../services/api';

const Profile = () => {
  const [user, setUser] = useState({});
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchUserProfile();
    fetchOrders();
  }, []);

  const fetchUserProfile = async () => {
    try {
      const response = await api.get('/auth/profile');
      setUser(response.data);
    } catch (error) {
      console.error('Error fetching profile:', error);
    }
  };

  const fetchOrders = async () => {
    try {
      const response = await api.get('/orders');
      setOrders(response.data);
    } catch (error) {
      console.error('Error fetching orders:', error);
    }
  };

  return (
    <Container>
      <h1 className="my-4">Profile</h1>
      <Row>
        <Col md={6}>
          <Card>
            <Card.Body>
              <Card.Title>User Information</Card.Title>
              <p><strong>Name:</strong> {user.name}</p>
              <p><strong>Email:</strong> {user.email}</p>
              <p><strong>Role:</strong> {user.role}</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6}>
          <Card>
            <Card.Body>
              <Card.Title>Order History</Card.Title>
              <ListGroup variant="flush">
                {orders.map(order => (
                  <ListGroup.Item key={order._id}>
                    <p><strong>Order ID:</strong> {order._id}</p>
                    <p><strong>Total:</strong> ${order.totalPrice}</p>
                    <p><strong>Status:</strong> {order.status}</p>
                  </ListGroup.Item>
                ))}
              </ListGroup>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Profile;
