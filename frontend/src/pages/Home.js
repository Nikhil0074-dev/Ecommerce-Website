import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <Container className="text-center my-5">
      <Row>
        <Col>
          <h1>Welcome to Our E-Commerce Store</h1>
          <p className="lead">Discover amazing products at great prices</p>
          <Button as={Link} to="/products" variant="primary" size="lg">
            Shop Now
          </Button>
        </Col>
      </Row>
    </Container>
  );
};

export default Home;
