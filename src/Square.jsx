import React from "react";

const Square = ({ colorValue, hexValue, isDarkText }) => {
  return (
    <section
      className="square"
      style={{
        backgroundColor: colorValue,
        color: isDarkText ? "black" : "white",
      }}
    >
      <p>{colorValue ?? "Empty value"}</p>
      <p>{hexValue ?? ""}</p>
    </section>
  );
};

export default Square;
