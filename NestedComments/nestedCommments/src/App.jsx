import { posts } from "./comments"
import './App.css'
import NestedPosts from "./NestedComments"

function App() {
  console.log(posts)
  
  return (
    <>
      <div style={{ height: "100vh", display: "flex", justifyContent: "center" , flexDirection: "column"}}>
        {posts &&
          posts.map((post, ind) => (
            <div onClick={()=>{setOpen((prev)=> !prev)}} key={ind} >
              {post.postData &&
                <h1>{post.postData}</h1>
              }
              <NestedPosts  post={post}  />
            </div>
          ))
       }

      </div>
    </>
  )
}

export default App
