import React, { useState } from 'react';

const StarRating = () => {
  const [rating, setRating] = useState(0);      // Selected rating
  const [hover, setHover] = useState(null);     // Hovered star

  return (
    <div style={{ fontSize: '2rem', padding: '20px' }}>
      {[...Array(5)].map((_, index) => {
        const starValue = index + 1;
        return (
          <span
            key={starValue}
            style={{
              cursor: 'pointer',
              color: starValue <= (hover || rating) ? '#ffc107' : '#e4e5e9',
              transition: 'color 200ms'
            }}
            onClick={() => setRating(starValue)}
            onMouseEnter={() => setHover(starValue)}
            onMouseLeave={() => setHover(null)}
          >
            ★
          </span>
        );
      })}
      <div style={{ marginTop: '10px' }}>
        {rating > 0 ? `You rated ${rating} star${rating > 1 ? 's' : ''}` : 'Click to rate'}
      </div>
    </div>
  );
};

export default StarRating;