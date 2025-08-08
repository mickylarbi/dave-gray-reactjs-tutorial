import React from "react";
import { FaTrashAlt } from "react-icons/fa";

const LineItem = (props) => {
  return (
    <li className="item" >
      <input
        type="checkbox"
        checked={props.item.checked}
        onChange={() => props.handleCheck(props.item.id)}
      />
      <label
        style={{ textDecoration: props.item.checked ? "line-through" : null }}
        onDoubleClick={() => props.handleCheck(props.item.id)}
      >
        {props.item.item}
      </label>
      <FaTrashAlt
        role="button"
        onClick={() => props.handleDelete(props.item.id)}
        tabIndex={0}
        aria-label={`Delete ${props.item.item}`}
      ></FaTrashAlt>
    </li>
  );
};

export default LineItem;
