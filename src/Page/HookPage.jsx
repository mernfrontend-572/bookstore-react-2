import { useEffect, useState } from "react";

const HookPage = () => {
  const [isFetch, setIsFetch] = useState(false);
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    if (isFetch) {
      fetch("https://jsonplaceholder.typicode.com/posts")
        .then((res) => res.json())
        .then((data) => setPosts(data));
    }
  }, [isFetch]);

  console.log(posts);
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
      <button onClick={() => setIsFetch(true)}>Fetch Data</button>
      <div>
        {posts.map((post) => (
          <div>
            <h1 className="bg-rose-300 mt-2">
              {post?.id} : {post.title}
            </h1>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HookPage;
