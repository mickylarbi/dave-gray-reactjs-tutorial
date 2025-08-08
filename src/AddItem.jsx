import React, { useRef, useState } from "react";
import { FaPlus } from "react-icons/fa";

const AddItem = (props) => {
  const inputRef = useRef(); // kinda like focus node in flutter

  const [newItem, setNewItem] = useState("");

  const items = props.items;

  const addItem = (item) => {
    const id = items.length ? items[items.length - 1].id + 1 : 1;
    const myNewItem = { id, checked: false, item };

    const listitems = [...items, myNewItem];
    props.setItems(listitems);
  };

  const handleSubmit = (event) => {
    event.preventDefault(); // prevents browser window reload
    if (!newItem) return;
    addItem(newItem);
    setNewItem("");
  };

  return (
    <form className="addForm" onSubmit={handleSubmit}>
      <label htmlFor="addItem">Add Item</label>
      <input
        type="text"
        autoFocus
        ref={inputRef}
        id="addItem"
        placeholder="Add item"
        required
        value={newItem}
        onChange={(e) => setNewItem(e.target.value)}
      />
      <button
        type="submit"
        aria-label="Add item"
        onClick={(e) => inputRef.current.focus()}
      >
        <FaPlus />
      </button>
    </form>
  );
};

export default AddItem;
