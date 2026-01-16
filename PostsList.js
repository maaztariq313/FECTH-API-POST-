import React, { useEffect, useState } from "react";
import "../Posts.css";

const PostsList = () => {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/photos")
      .then((res) => res.json())
      .then((data) => {
        setPhotos(data.slice(0, 12));
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading images...</p>;

  return (
    <div className="posts-container">
      {photos.map((photo) => (
        <div key={photo.id} className="post-card">
          <img
            src={photo.thumbnailUrl}
            alt={photo.title}
            className="post-image"
          />
          <h3>{photo.title}</h3>
        </div>
      ))}
    </div>
  );
};

export default PostsList;
