import Header from './Header';
import Content from './Content';
import Footer from './Footer';
import { useState } from 'react';
import AddItem from './AddItem';
import SearchItem from './SearchItem';

function App() {

  const [items, setItems] = useState(JSON.parse(localStorage.getItem('shoppingList')));

  const setAndSaveItems = (newItems) => {
    setItems(newItems);
    localStorage.setItem("shoppingList", JSON.stringify(newItems));
  }

  const [search, setSearch] = useState("");



  return (
    <div className="App">
      <Header title='Groceries' />
      <AddItem
        items={items}
        setAndSaveItems={setAndSaveItems}
      />
      <SearchItem search={search} setSearch={setSearch} />
      <Content
        items={items.filter(item => item.item.toLowerCase().includes(search.toLowerCase()))}
        setItems={setItems}
        setAndSaveItems={setAndSaveItems}
      />
      <Footer length={items.length} />
    </div>
  );
}

export default App;
