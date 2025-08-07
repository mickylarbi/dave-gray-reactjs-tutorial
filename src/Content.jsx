import React, { useState } from "react";

const Content = () => {
  const [name, setName] = useState("Mike");

  const handleName = () => {
    const names = ["Bob", "Kevin", "Mike"];
    const randomInt = Math.floor(Math.random() * 3);
    setName(names[randomInt]);
  };

  const handleClick = () => {
    console.log("you clicked");
  };

  const handleClick2 = (name) => {
    console.log(`${name} was clicked`);
  };

  const handleClick3 = (event) => {
    console.log(event);
  };

  return (
    <main>
      <p>Hello {name}!</p>
      <button onClick={handleName}>Change name</button>
      <button onClick={() => handleClick2("Mike")}>Click It</button>
      <button onClick={(e) => handleClick3(e)}>Click It</button>
    </main>
  );
};

export default Content;
