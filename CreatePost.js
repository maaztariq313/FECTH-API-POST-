import React, { useState } from "react";
import "../Posts.css";

const CreatePost = () => {
  const [title, setTitle] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [createdPhoto, setCreatedPhoto] = useState(null);

  const isFormValid = title.trim() !== "" && imageUrl.trim() !== "";

  const handleSubmit = (e) => {
    e.preventDefault();

    fetch("https://jsonplaceholder.typicode.com/photos", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title,
        url: imageUrl,
        thumbnailUrl: imageUrl,
        albumId: 1,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        setCreatedPhoto(data);
        setTitle("");
        setImageUrl("");
      });
  };

  return (
    <div className="form-container">
      <h2>Create New Image</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Image title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="url"
          placeholder="Image URL"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
        />

        <button type="submit" disabled={!isFormValid}>
          Submit
        </button>
      </form>

      {createdPhoto && (
        <div className="response-box">
          <h4>Image Created Successfully</h4>
          <p>
            <strong>ID:</strong> {createdPhoto.id}
          </p>
          <p>
            <strong>Title:</strong> {createdPhoto.title}
          </p>
          <p>
            <strong>URL:</strong> {createdPhoto.url}
          </p>
          {createdPhoto.url && (
            <img
              src={createdPhoto.thumbnailUrl || createdPhoto.url}
              alt={createdPhoto.title}
              className="post-image"
            />
          )}
        </div>
      )}
    </div>
  );
};

export default CreatePost;
