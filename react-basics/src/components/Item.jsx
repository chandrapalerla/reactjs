import React from "react";

const Item = ({ item, isEven }) => {
  const { id, name, description, image } = item;

  return (
    <div className="item-container">
      
      {/* Image */}
      {image && (
        <img
          src={image}
          alt={name || "Item image"}
          onError={(e) => (e.target.alt = "Image not available")}
        />
      )}

      {/* Heading */}
      <h2 className={isEven ? "even" : "odd"}>
        {name} - {id}
      </h2>

      {/* Description */}
      <p style={{ color: "red" }}>
        {description}
      </p>
    </div>
  );
};

export default Item;