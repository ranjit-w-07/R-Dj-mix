import React from 'react';
import { Container } from 'react-bootstrap';

// Inline SVG for the Heart Icon
const HeartIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="currentColor">
    <path d="M47.6 300.4L182.6 165.4C221.4 126.6 288.6 126.6 327.4 165.4L462.4 300.4C501.2 339.2 501.2 406.4 462.4 445.2C423.6 484 356.4 484 317.6 445.2L256 383.6L194.4 445.2C155.6 484 88.4 484 49.6 445.2C10.8 406.4 10.8 339.2 49.6 300.4Z"/>
  </svg>
);

const Footer = () => {
  return (
    <footer className="bg-dark text-white py-4 mt-auto">
      <Container className="text-center">
        <p className="mb-1">
          <span className="text-danger me-1"><HeartIcon width={16} height={16} /></span>   Remixes with Ranjit | &copy; {new Date().getFullYear()} DJ Remix Hub
        </p>
        <p className="small text-muted mb-0">
          This site is for promotional use. All rights reserved to Ranjit Mix.
        </p>
        <h5>ranjitwaghmare710@gmail.com</h5>
      </Container>
    </footer>
  );
};

export default Footer;