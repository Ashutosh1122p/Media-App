
const EmptyPost = () => {
        let {postList}= useContext(PostContext)

  return (
    <>
{ postList.length==0 && <b><h2 className=' text-center text-danger fw-bold border border-5 border-success rounded-4 p-4 bg-light'>No post added</h2></b> }    </>
  )
}

export default EmptyPost
import { useContext } from "react"
import PostContext from "./Store/PostDataStore"

