import React from 'react';
import { Card, Button } from 'react-bootstrap';
import './SongCard.css'; // new styles for the card

// Inline SVG for the Download Icon
const DownloadIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="currentColor" aria-hidden="true">
    <path d="M288 32c0-17.7-14.3-32-32-32s-32 14.3-32 32V274.7l-73.4-73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l128 128c12.5 12.5 32.8 12.5 45.3 0l128-128c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L288 274.7V32zM64 352c-35.3 0-64 28.7-64 64v32c0 35.3 28.7 64 64 64H448c35.3 0 64-28.7 64-64V416c0-35.3-28.7-64-64-64H392v48h56c8.8 0 16 7.2 16 16v32c0 8.8-7.2 16-16 16H64c-8.8 0-16-7.2-16-16V416c0-8.8 7.2-16 16-16h56v-48H64z"/>
  </svg>
);

// Inline SVG for the YouTube Icon
const YoutubeIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512" fill="currentColor" aria-hidden="true">
    <path d="M549.65 144.15A110.4 110.4 0 0 0 511.92 105.17A57.8 57.8 0 0 0 472 92.21C424.18 87.05 288 87.05 288 87.05C288 87.05 151.82 87.05 104 92.21C64.08 105.17 26.35 144.15 26.35 144.15C26.35 144.15 26.35 367.85 26.35 367.85A110.4 110.4 0 0 0 64.08 406.83A57.8 57.8 0 0 0 104 419.79C151.82 424.95 288 424.95 288 424.95C288 424.95 424.18 424.95 472 419.79C511.92 406.83 549.65 367.85 549.65 367.85C549.65 367.85 549.65 144.15 549.65 144.15ZM232 353V159L384 256L232 353Z" />
  </svg>
);

const SongCard = ({ song }) => {
  // Function to handle the redirect when the title is clicked
  const handleTitleClick = () => {
    if (!song.youtubeLink) return;
    window.open(song.youtubeLink, '_blank', 'noopener,noreferrer'); // Open YouTube link in a new tab
  };

  return (
    <Card className="song-card shadow-sm h-100 border-0 rounded-3">
      <Card.Img
        variant="top"
        src={song.image}
        alt={song.title || 'Song image'}
        className="song-img"
        loading="lazy"
      />
      <Card.Body className="card-body">
        {/* Title: Clickable to YouTube — using a button for accessibility */}
        <Card.Title className="mb-0">
          <button
            type="button"
            className="song-title-btn"
            onClick={handleTitleClick}
            aria-label={`Open ${song.title} on YouTube`}
            title="Open in YouTube (new tab)"
          >
            <YoutubeIcon width={18} height={18} className="me-1" />
            <span className="text-truncate" style={{ maxWidth: '100%' }}>{song.title}</span>
          </button>
        </Card.Title>

        <div className="song-meta">Timing: {song.timing}</div>

        <div className="song-desc">
          {song.description}
        </div>

        <div className="song-actions d-grid">
          {/* Download button disabled until you add a real download link */}
          {/* <Button
            variant="danger"
            href={song.downloadLink || '#'}
            onClick={(e) => {
              // prevent navigation if no download link provided
              if (!song.downloadLink) e.preventDefault();
            }}
            disabled={!song.downloadLink}
            className="shadow-sm"
            aria-disabled={!song.downloadLink}
            title={song.downloadLink ? 'Download song' : 'Download not available yet'}
          >
            <DownloadIcon width={16} height={16} className="me-2" />
            {song.downloadLink ? 'Download Song' : 'Download (coming soon)'}
          </Button> */}
        </div>
      </Card.Body>

      <Card.Footer className="card-footer">
        Category: {song.category}
      </Card.Footer>
    </Card>
  );
};

export default SongCard;
