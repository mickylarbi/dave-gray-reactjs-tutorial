import React from "react";

const Content = () => {
  const handleName = () => {
    const names = ["Bob", "Kevin", "Mike"];
    const randomInt = Math.floor(Math.random() * 3);
    return names[randomInt];
  };
  return (
    <main>
      <p>Hello {handleName()}!</p>
    </main>
  );
};

export default Content;
