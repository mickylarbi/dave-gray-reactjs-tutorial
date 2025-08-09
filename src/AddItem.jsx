import React, { useRef, useState } from "react";
import { FaPlus } from "react-icons/fa";
import apiRequest from "./apiRequest";
import { API_URL } from "./constants";

const AddItem = (props) => {
  const inputRef = useRef(); // kinda like focus node in flutter

  const [newItem, setNewItem] = useState("");

  const items = props.items;

  const addItem = async (item) => {
    const id = items.length ? items[items.length - 1].id + 1 : 1;
    const myNewItem = { id, checked: false, item };

    const listitems = [...items, myNewItem];
    props.setItems(listitems);

    const postOptions = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(myNewItem),
    };

    const result = await apiRequest(API_URL, postOptions);
    if (result) props.setFetchError(result);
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
