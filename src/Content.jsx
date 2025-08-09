const Content = ({ items }) => {
  console.log("items: ", items);
  return (
    <main>
      <ul>
        {items.map((item) => (
          <li key={item.id}>{JSON.stringify(item)}</li>
        ))}
      </ul>
    </main>
  );
};

export default Content;
