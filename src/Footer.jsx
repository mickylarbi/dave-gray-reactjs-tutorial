import React from "react";

const Footer = (props) => {
  return (
    <footer>
      <p>
        {props.length} list item{props.length === 1 ? "" : "s"}
      </p>
    </footer>
  );
};

export default Footer;
