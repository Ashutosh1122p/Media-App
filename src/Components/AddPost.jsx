import { useContext, useRef } from "react"
import PostContext from "./Store/PostDataStore"

const AddPost = () => {
  let userId=useRef()
  let title=useRef()
  let body=useRef()
  let tags=useRef()
  let likes=useRef()
  let dislikes=useRef()
  let views=useRef()

  let {addPost}=useContext(PostContext)
  let handleOnSubmit=()=>
  { 
    event.preventDefault();
    addPost(userId.current.value,
      title.current.value,
      body.current.value,
      tags.current.value.split(' '),
      likes.current.value,
      dislikes.current.value,
      views.current.value);
      userId.current.value=' ',
      title.current.value='',
      body.current.value='',
      tags.current.value='',
      likes.current.value=" "
      dislikes.current.value=" ",
      views.current.value=" "
  }

 
  return (
    <form className="form-add-post mx-5" onSubmit={handleOnSubmit}>
      <h1 className="text-center bg-info border border-black rounded border border-3">ADD POST</h1>
  <div className="mb-3">
    <label htmlFor="userId" className="form-label"> User ID</label>
    <input type="text" className="form-control" id="userId" ref={userId}/>
  </div>
    <div className="mb-3">
    <label htmlFor="title" className="form-label"> title</label>
    <input type="text" className="form-control" id="title" ref={title}/>
  </div>
  <div className="mb-3">
    <label htmlFor="body" className="form-label"> Body</label>
    <input type="text" className="form-control" id="body" ref={body}/>
  </div>
  <div className="mb-3">
    <label htmlFor="tags" className="form-label"> tags</label>
    <input type="text" className="form-control" id="tags" ref={tags}/>
  </div>
  <div className="mb-3">
    <label htmlFor="likes" className="form-label"> Reactions:Likes</label>
    <input type="text" className="form-control" id="likes" ref={likes}/>
  </div>
  <div className="mb-3">
    <label htmlFor="dislikes" className="form-label"> Reactions : Dislikes</label>
    <input type="text" className="form-control" id="dislikes" ref={dislikes}/>
  </div>
  <div className="mb-3">
    <label htmlFor="views" className="form-label"> Views</label>
    <input type="text" className="form-control" id="views" ref={views}/>
  </div>

  <button type="submit" className="btn btn-primary">Upload</button>
</form>

  )
}

export default AddPost
