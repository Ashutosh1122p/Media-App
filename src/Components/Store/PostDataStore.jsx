import { createContext} from "react";

const PostContext =createContext({
    postList:[],
    addPost:()=>{},
     deletePost:()=>{}
})


export default PostContext
