import Header from './Header';
import Content from './Content';
import Footer from './Footer';
import { useEffect, useState } from 'react';
import AddItem from './AddItem';
import SearchItem from './SearchItem';
import { API_URL } from './constants';

function App() {

  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");
  const [fetchError, setFetchError] = useState(null)
  const [isLoading, setIsLoading] = useState(true)


  useEffect(() => {
    const fetchItems = async () => {
      try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error('Did not receive expected data')
        const listItems = await response.json()
        console.log(listItems)
        setItems(listItems)
        setFetchError(null)
      } catch (error) {
        setFetchError(error.message)
      } finally {
        setIsLoading(false)
      }
    }
    setTimeout(fetchItems, 2000);

  }, [])

  // useEffect(() => {
  //   localStorage.setItem("shoppingList", JSON.stringify(items));
  // }, [items])


  return (
    <div className="App">
      <Header title='Groceries' />
      <AddItem
        items={items}
        setItems={setItems}
        setFetchError={setFetchError}
      />
      <SearchItem search={search} setSearch={setSearch} />
      <main>
        {isLoading && <p>Loading items...</p>}
        {fetchError && <p style={{ color: "red" }}>{`Error: ${fetchError}`}</p>}
        {!fetchError && !isLoading && <Content
          items={items.filter(item => item.item.toLowerCase().includes(search.toLowerCase()))}
          setItems={setItems}
          setFetchError={setFetchError}
        />}

      </main>
      <Footer length={items.length} />
    </div>
  );
}

export default App;
