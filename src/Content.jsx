import { API_URL } from "./constants";
import ItemList from "./ItemList";

const Content = (props) => {
  const handleCheck = (id) => {
    const newItems = props.items.map((item) =>
      item.id === id ? { ...item, checked: !item.checked } : item
    );
    props.setItems(newItems);

    const myItem = newItems.find((e) => e.id === id);
    const updateOptions = {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ checked: myItem.checked }),
    };
    const reqUrl = `${API_URL}/${id}`;
    const result = fetch(reqUrl, updateOptions);
    if (!result) props.setFetchError(result);
  };

  const handleDelete = (id) => {
    const newItems = props.items.filter((item) => item.id !== id);
    props.setItems(newItems);

    const deleteOptions = { method: "DELETE" };
    const reqUrl = `${API_URL}/${id}`;
    const result = fetch(reqUrl, deleteOptions);
    if (!result) props.setFetchError(result);
  };

  return (
    <>
      {props.items.length ? (
        <ItemList
          items={props.items}
          handleCheck={handleCheck}
          handleDelete={handleDelete}
        />
      ) : (
        <p style={{ marginTop: "2rem" }}>Your list is empty</p>
      )}
    </>
  );
};

export default Content;
