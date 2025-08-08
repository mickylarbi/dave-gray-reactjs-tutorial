import ItemList from "./ItemList";

const Content = (props) => {
  const handleCheck = (id) => {
    const newItems = props.items.map((item) =>
      item.id === id ? { ...item, checked: !item.checked } : item
    );
    props.setAndSaveItems(newItems);
  };

  const handleDelete = (id) => {
    const newItems = props.items.filter((item) => item.id !== id);
    props.setAndSaveItems(newItems);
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
