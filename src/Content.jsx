const Content = ({ items }) => {
  console.log("items: ", items);
  return (
    <main>
      <table>
        {items.map((item) => (
          <tr>
            {Object.keys(item).map((key) => (
              <td>{JSON.stringify(item[key])}</td>
            ))}
          </tr>
        ))}
      </table>
    </main>
  );
};

export default Content;
