import React, { useState } from "react";

const Stars = () => {
  const [rating, setRating] = useState(2);
  const [hover, setHover] = useState(0);

  return (
    <div className="text-center m-10">
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          className="text-3xl"
          key={star}
          onClick={() => setRating(star)}
          onMouseEnter={() => setHover(star)}
          onMouseLeave={() => setHover(0)}
        >
          {star <= (hover || rating) ? "★" : "☆"}
        </span>
      ))}
    </div>
  );
};

export default Stars;
