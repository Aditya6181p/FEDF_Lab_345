import { useEffect, useState } from "react";

function App() {
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    async function loadData() {
      // Step 1: Get user
      const userResponse = await fetch(
        "https://jsonplaceholder.typicode.com/users/1"
      );
      const userData = await userResponse.json();o

      setUser(userData);

      // Step 2: Get posts of that user
      const postResponse = await fetch(
        `https://jsonplaceholder.typicode.com/posts?userId=${userData.id}`
      );
      const postData = await postResponse.json();

      setPosts(postData);
    }

    loadData();
  }, []);

  return (
    <div>
      <h2>User Details</h2>

      {user && <p>Name: {user.name}</p>}

      <h2>Posts</h2>

      <ul>
        {posts.map((post) => (
          <li key={post.id}>{post.title}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;