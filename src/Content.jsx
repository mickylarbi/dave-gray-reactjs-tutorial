import ItemList from "./ItemList";

const Content = (props) => {
  const handleCheck = (id) => {
    const newItems = props.items.map((item) =>
      item.id === id ? { ...item, checked: !item.checked } : item
    );
    props.setItems(newItems);
    localStorage.setItem("shoppingList", JSON.stringify(newItems));
  };

  const handleDelete = (id) => {
    const newItems = props.items.filter((item) => item.id !== id);
    props.setItems(newItems);
    localStorage.setItem("shoppingList", JSON.stringify(newItems));
  };

  return (
    <main>
      {props.items.length ? (
        <ItemList
          items={props.items}
          handleCheck={handleCheck}
          handleDelete={handleDelete}
        />
      ) : (
        <p style={{ marginTop: "2rem" }}>Your list is empty</p>
      )}
    </main>
  );
};

export default Content;
