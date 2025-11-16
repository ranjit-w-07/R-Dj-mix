import React from 'react';
import { Navbar, Nav, Container } from 'react-bootstrap';
import { FaYoutube, FaInstagram, FaFacebook } from 'react-icons/fa';
import './Header.css'; 

const Header = ({ setSelectedCategory, setCurrentPage, selectedCategory }) => {

  // call filter from App.jsx
  const handleCategory = (cat) => {
    setSelectedCategory(cat);
    setCurrentPage(1);  // reset pagination to page 1
  };

  return (
    <>
      <Navbar bg="dark" variant="dark" expand="lg" sticky="top">
        <Container>
          <Navbar.Brand 
  style={{ cursor: "pointer" }} 
  onClick={() => handleCategory("Home")}
>
  <span className="text-danger">🎧</span> <strong>DJ Remix Hub</strong>
</Navbar.Brand>

          <Navbar.Toggle aria-controls="basic-navbar-nav" />

          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">

              <Nav.Link
                onClick={() => handleCategory("Home")}
                className={selectedCategory === "Home" ? "active-cat" : ""}
              >
                Home
              </Nav.Link>

              <Nav.Link
                onClick={() => handleCategory("Marathi Dj")}
                className={selectedCategory === "Marathi Dj" ? "active-cat" : ""}
              >
                Marathi Dj
              </Nav.Link>

              <Nav.Link
                onClick={() => handleCategory("Hindi Dj")}
                className={selectedCategory === "Hindi Dj" ? "active-cat" : ""}
              >
                Hindi Dj
              </Nav.Link>

              <Nav.Link
                onClick={() => handleCategory("Latest Uploaded")}
                className={selectedCategory === "Latest Uploaded" ? "active-cat" : ""}
              >
                Latest Uploaded
              </Nav.Link>

            </Nav>

            <Nav>
              <Nav.Link href="YOUR_YOUTUBE_URL" target="_blank">
                <FaYoutube size={24} className="mx-2 text-danger" />
              </Nav.Link>
              <Nav.Link href="YOUR_INSTAGRAM_URL" target="_blank">
                <FaInstagram size={24} className="mx-2" style={{ color: '#E4405F' }} />
              </Nav.Link>
              <Nav.Link href="YOUR_FACEBOOK_URL" target="_blank">
                <FaFacebook size={24} className="mx-2 text-primary" />
              </Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <div className="scroll-wrapper text-light py-2">
        <p className="scroll-text">
          All types of DJ songs are created! Contact us — 📞 1234567890 | 📩 abc123@gmail.com 
        </p>
      </div>
    </>
  );
};

export default Header;
