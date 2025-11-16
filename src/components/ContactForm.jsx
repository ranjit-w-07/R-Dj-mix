import React, { useState } from 'react';
import { Form, Button, Card, Collapse } from 'react-bootstrap';
// Using inline SVGs instead of react-icons/fa for stability
// --- Inline SVGs ---
const EnvelopeIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="currentColor">
    <path d="M48 64C21.5 64 0 85.5 0 112V400c0 26.5 21.5 48 48 48H464c26.5 0 48-21.5 48-48V112c0-26.5-21.5-48-48-48H48zM428.1 172.1L264.9 334.8c-7.8 7.4-19.4 7.4-27.2 0L83.9 172.1C75.3 163.7 75.3 150.3 83.9 141.9s22.1-7.1 30.7 0L256 277.4l141.4-135.5c8.6-7.1 22.1-7.1 30.7 0s8.6 22.2 0 30.7z"/>
  </svg>
);
const TimesIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512" fill="currentColor">
    <path d="M342.6 150.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192 210.7 86.6 105.3c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L146.7 256 41.4 361.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192 301.3 297.4 406.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.3 256 342.6 150.6z"/>
  </svg>
);
const CommentIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="currentColor">
    <path d="M128 0C198.7 0 256 57.3 256 128V288c0 70.7-57.3 128-128 128H48c-26.5 0-48-21.5-48-48V128C0 57.3 57.3 0 128 0zm192 128V288c0 70.7 57.3 128 128 128h80c26.5 0 48-21.5 48-48V128c0-70.7-57.3-128-128-128H320zM32 448H480c17.7 0 32 14.3 32 32s-14.3 32-32 32H32c-17.7 0-32-14.3-32-32s14.3-32 32-32z"/>
  </svg>
);
// --- End Inline SVGs ---

const ContactForm = () => {
  // ✅ FIX: Correct useState declaration and placement
  const [isOpen, setIsOpen] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you! Your message has been sent. (This is a mock submission.)');
    setIsOpen(false);
  };

  return (
    <div className="fixed-right">
      
      {/* Toggle Button - always visible, uses Bootstrap classes for rounded look */}
      <Button 
        variant="danger" 
        onClick={() => setIsOpen(!isOpen)}
        aria-controls="contact-form-collapse"
        aria-expanded={isOpen}
        className="rounded-circle shadow-lg p-3"
        style={{ width: '60px', height: '60px', marginBottom: isOpen ? '10px' : '0' }}
      >
        {isOpen ? <TimesIcon width={20} height={20} /> : <CommentIcon width={20} height={20} />}
      </Button>

      {/* Collapsible Form */}
      <Collapse in={isOpen}>
        <Card id="contact-form-collapse" className="shadow-2xl border-0" style={{ width: '300px' }}>
          <Card.Header className="bg-dark text-white d-flex justify-content-between align-items-center">
            <span className="fw-bold"><EnvelopeIcon width={16} height={16} className="me-2" /> Contact Us</span>
          </Card.Header>
          <Card.Body>
            <Form onSubmit={handleSubmit}>
              
              <Form.Group className="mb-2" controlId="formContactName">
                <Form.Control type="text" placeholder="Your Name" required size="sm" />
              </Form.Group>

              <Form.Group className="mb-2" controlId="formContactEmail">
                <Form.Control type="email" placeholder="Your Email" required size="sm" />
              </Form.Group>

              <Form.Group className="mb-3" controlId="formContactMessage">
                <Form.Control 
                  as="textarea" 
                  rows={3} 
                  placeholder="What can we mix for you?" 
                  required 
                  size="sm" 
                />
              </Form.Group>
              
              <div className="d-grid">
                <Button variant="danger" type="submit">
                  Send Message
                </Button>
              </div>
            </Form>
          </Card.Body>
        </Card>
      </Collapse>
    </div>
  );
};

export default ContactForm;
