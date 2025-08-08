import Header from './Header';
import Content from './Content';
import Footer from './Footer';
import { useEffect, useState } from 'react';
import AddItem from './AddItem';
import SearchItem from './SearchItem';

function App() {

  const [items, setItems] = useState(JSON.parse(localStorage.getItem('shoppingList')));
  const [search, setSearch] = useState("");

  // useEffect(()=>{}) // runs at every render
  // useEffect(()=>{}, []) // runs at load time
  // useEffect(()=>{}, [items]) // runs when items changes state

  // useEffect(() => {
  //   const items = JSON.parse(localStorage.getItem('shoppingList'))
  //   setItems(items)
  // }, [])

  useEffect(() => {
    localStorage.setItem("shoppingList", JSON.stringify(items));
  }, [items])


  return (
    <div className="App">
      <Header title='Groceries' />
      <AddItem
        items={items}
        setItems={setItems}
      />
      <SearchItem search={search} setSearch={setSearch} />
      <Content
        items={items.filter(item => item.item.toLowerCase().includes(search.toLowerCase()))}
        setItems={setItems}
      />
      <Footer length={items.length} />
    </div>
  );
}

export default App;
