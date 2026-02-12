import React from 'react';
import { Container } from 'react-bootstrap';

const Footer = () => {
  return (
    <footer className="bg-dark text-light py-4 mt-5">
      <Container>
        <div className="text-center">
          <p>&copy; 2023 E-Commerce Website. All rights reserved.</p>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
