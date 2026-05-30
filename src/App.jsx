import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'

function App() {
  const [posts, setPosts] = useState([])
  axios.defaults.withCredentials = true;

  useEffect(() => {
    axios
      .get('http://127.0.0.1:8000/api/posts/')
      .then((response) => {
        setPosts(response.data)
      })
      .catch((error) => {
        console.error(error)
      })
  }, [])

  return (
    <div>
      <h1>Bagaje</h1>

      {posts.map((post) => (
        <div
          key={post.id}
          style={{
            border: '1px solid #ccc',
            padding: '1rem',
            marginBottom: '1rem',
          }}
        >
          <h2>{post.title}</h2>
          <p>{post.content}</p>

          {post.image && (
            <img
              src={`http://127.0.0.1:8000${post.image}`}
              alt={post.title}
              width="300"
            />
          )}
        </div>
      ))}
    </div>
  )
}

export default App