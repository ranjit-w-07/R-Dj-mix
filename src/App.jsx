import React, { useState } from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import Header from './components/Header';
import Footer from './components/Footer';
import SongCard from './components/SongCard';
import ContactForm from './components/ContactForm';
import { songs } from './data/songs';
import './App.css';

const App = () => {

  // -----------------------
  // CATEGORY STATE
  // -----------------------
  const [selectedCategory, setSelectedCategory] = useState("Home");

  // -----------------------
  // PAGINATION SETTINGS
  // -----------------------
  const ITEMS_PER_PAGE = 10;
  const [currentPage, setCurrentPage] = useState(1);

  // -----------------------
  // 1️⃣ FILTERING LOGIC
  // -----------------------
  let filteredSongs = songs;

  if (selectedCategory === "Marathi Dj") {
    filteredSongs = songs.filter(s => s.category === "Marathi Dj");
  }

  if (selectedCategory === "Hindi Dj") {
    filteredSongs = songs.filter(s => s.category === "Hindi Dj");
  }

  if (selectedCategory === "Latest Uploaded") {
    filteredSongs = [...songs].reverse(); // newest first
  }

  // Home = show all songs

  // -----------------------
  // 2️⃣ PAGINATION BASED ON FILTERED LIST
  // -----------------------
  const totalPages = Math.ceil(filteredSongs.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentSongs = filteredSongs.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  // Pagination Handlers
  const goPrev = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const goNext = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };


  return (
    <div className="d-flex flex-column min-vh-100 bg-gray-100">
      <Header  selectedCategory={selectedCategory} 
  setSelectedCategory={setSelectedCategory} />


      <main className="flex-grow-1 py-5">
        <Container >

         

          

          {/* Song Grid */}
  <Row 
  xs={1}
  sm={2}
  md={2}
  lg={3}
  xl={3}
  xxl={4}
  className="g-4 justify-content-start"
>


  {currentSongs.map(song => (
    <Col key={song.id} className="d-flex align-items-stretch">
      <SongCard song={song} />
    </Col>
  ))}
</Row>


          {/* Pagination Controls */}
          <div className="d-flex justify-content-center gap-3 mt-5">
            <Button variant="secondary" onClick={goPrev} disabled={currentPage === 1}>
              ⬅ Prev
            </Button>

            <Button variant="secondary" onClick={goNext} disabled={currentPage === totalPages}>
              Next ➡
            </Button>
          </div>

          <p className="text-center mt-3 text-muted">
            Page {currentPage} of {totalPages}
          </p>

        </Container>
      </main>

      <Footer />
      <ContactForm />
    </div>
  );
};

export default App;
