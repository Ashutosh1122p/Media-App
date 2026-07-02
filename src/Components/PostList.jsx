import { useContext } from "react"
import Post from "./Post"
import PostContext from "./Store/PostDataStore"
import EmptyPost from "./EmptyPost"
import LoadingSpinner from "./LoadingSpinner"

const PostList = ({spinner}) => {
  let {postList}=useContext(PostContext)
  return (
    <>
    <EmptyPost></EmptyPost>
    <h2 className=' text-center text-danger fw-bold border border-5 border-success rounded-4 p-4 bg-light'>POSTS</h2>
       {spinner && <LoadingSpinner></LoadingSpinner>}
    {postList.map(post=> <Post key={post.id} post={post}></Post>
)}
  
    </>
  )
}

export default PostList
