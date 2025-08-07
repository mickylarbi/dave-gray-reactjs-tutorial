import React from "react";

const Content = () => {
  const handleName = () => {
    const names = ["Bob", "Kevin", "Mike"];
    const randomInt = Math.floor(Math.random() * 3);
    return names[randomInt];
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
      <p>Hello {handleName()}!</p>
      <button onClick={handleClick}>Click It</button>
      <button onClick={() => handleClick2("Mike")}>Click It</button>
      <button onClick={(e) => handleClick3(e)}>Click It</button>
    </main>
  );
};

export default Content;
