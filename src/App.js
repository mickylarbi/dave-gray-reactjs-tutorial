import { Route, Routes, useNavigate } from "react-router-dom";
import About from "./About";
import Home from "./Home";
import Missing from "./Missing";
import NewPost from "./NewPost";
import PostPage from "./PostPage";
import { useEffect, useState } from "react";
import { format } from "date-fns";
import Layout from "./Layout";
import api from './api/posts'
import EditPost from "./EditPost";
import useWindowSize from "./hooks/useWindowSize";
import useAxiosFetch from "./hooks/useAxiosFetch";

function App() {
  const [posts, setPosts] = useState([])
  const [search, setSearch] = useState('')
  const [searchResult, setSearchResult] = useState()
  const [postTitle, setPostTitle] = useState('')
  const [editTitle, setEditTitle] = useState('')
  const [editBody, setEditBody] = useState('')
  const [postBody, setPostBody] = useState('')

  const navigate = useNavigate()

  const { width } = useWindowSize()

  const { data, fetchError, isLoading } = useAxiosFetch('http://localhost:3500/posts')


  useEffect(() => {
    console.log('data:', data)
    setPosts(data)
  }, [data])

  useEffect(() => {
    console.log('posts', posts)
    const filteredResults = posts.filter(post =>
      post.body.toLowerCase().includes(search.toLowerCase() ?? '') ||
      post.title.toLowerCase().includes(search.toLowerCase() ?? '')
    )
    console.log(filteredResults)

    setSearchResult(filteredResults.reverse())
  }, [posts, search])

  const handleSubmit = async (e) => {
    e.preventDefault()
    const id = posts.length ? posts[posts.length - 1].id + 1 : 1
    const datetime = format(new Date(), 'MMMM dd, yyyy pp')
    const newPost = { id, title: postTitle, body: postBody, datetime }
    try {
      const response = await api.post('/posts', newPost)
      const allPosts = [...posts, response.data] 
      setPosts(allPosts)
      setPostTitle('')
      setPostBody('')
      navigate('/')
    } catch (error) {
      console.log(`Error: ${error.message}`);
    }

  }

  const handleEdit = async (id) => {
    const datetime = format(new Date(), 'MMMM dd, yyyy pp')
    const editedPost = {
      id, title: editTitle, body: editBody, datetime
    }
    try {
      const response = await api.put(`/posts/${id}`, editedPost)
      const allPosts = posts.map(post => post.id === id ? response.data : post)
      // console.log(allPosts)
      setPosts(allPosts)
      setEditTitle('')
      setEditBody('')
      navigate('/')
    } catch (error) {
      console.log(`Error: ${error.message}`);
    }
  }

  const handleDelete = async (id) => {
    try {
      await api.delete(`/posts/${id}`)
      const postsList = posts.filter(post => post.id !== id)
      setPosts(postsList)
      navigate('/')
    } catch (error) {
      console.log(`Error: ${error.message}`);
    }
  }

  return (
    <div className="App">
      <Routes>
        <Route path='/' element={<Layout search={search} setSearch={setSearch} width={width} />}>
          <Route index element={<Home posts={searchResult || posts} fetchError={fetchError} isLoading={isLoading} />} />

          <Route path="post">
            <Route index element={<NewPost
              handleSubmit={handleSubmit}
              postTitle={postTitle}
              setPostTitle={setPostTitle}
              postBody={postBody}
              setPostBody={setPostBody}
            />} />
            <Route path=':id' element={<PostPage posts={posts} handleDelete={handleDelete} />} />
          </Route>
          <Route path="edit/:id" element={<EditPost
            posts={posts}
            handleEdit={handleEdit}
            editTitle={editTitle}
            setEditTitle={setEditTitle}
            editBody={editBody}
            setEditBody={setEditBody}
          />} />
          <Route path='about' element={<About />} />
          <Route path='*' element={<Missing />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
