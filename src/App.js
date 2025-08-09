import { useEffect, useState } from "react";
import Nav from "./Nav";
import Content from "./Content";
import { API_URL } from "./constants";


function App() {
  const [selected, setSelected] = useState(0)
  const [items, setItems] = useState([]);

  const navItems = ['users', 'posts', 'comments'];


  useEffect(() => {
    const fetchItems = async () => {
      const url = `${API_URL}/${navItems[selected]}`
      const response = await fetch(url)
      setItems(await response.json())
    }

    fetchItems()
  }, [selected])

  return (
    <div className="App">
      <Nav
        navItems={navItems}
        selected={selected}
        setSelected={setSelected}
      />
      <Content
        items={items}
      />
    </div>
  );
}

export default App;
