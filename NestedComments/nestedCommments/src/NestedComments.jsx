import React, { use, useState } from 'react'


function NestedPosts(props) {
    const {post} = props;
    const [isOpen , setOpen] = useState(true)
    return (
    <>
      <div  style={{borderLeft: "gray 1px solid",marginLeft: "20px"}}>
        
        { post.commentData
        && <div onClick={()=>{setOpen((prev)=> !prev)}}    style={{
          width: "150px",
          fontSize: "20px",
          padding: "10px",
          margin: "5px",
          border: "1px solid",
          cursor: "pointer",
          background: isOpen ? "#f5f5f5" : "#ddd"
        }}>{post.commentData} {isOpen ? "⬆" : "⬇" }</div>  
      }
        {isOpen &&
          post.comments
          && post.comments.map((comment, ind)=>(
            <div >

              <NestedPosts post={comment} key={ind}/>
            </div>
          ))
        }

        </div>
    </>
  )
}

export default NestedPosts
