// import PostContext from "./Components/Store/PostDataStore";

// function App() {
//   let [activeSidebar, setActiveSidebar] = useState("Home");
//   let [postList, setPostlist] = useState([]);
//   let addPost = (userId, title, body, tags, likes, dislikes, views) => {
//     let newPost = {
//       id: Date.now(),
//       userId: userId,
//       title: title,
//       body: body,
//       tags: tags,
//       reactions: { likes: likes, dislikes: dislikes },
//       views: views,
//     };
//     let newPostlist = [newPost, ...dummyList];
//     setDummyList(newPostlist);
//   };
//   let deletePost = (id) => {
//     let newPostlist = dummyList.filter((post) => post.id !== id);
//     setDummyList(newPostlist);
//   };
//   let [dummyList, setDummyList] = useState([]);
//   let [spinner, setSpinner] = useState(true);
//   useEffect(() => {
//     setSpinner(true);
//     fetch("https://dummyjson.com/posts")
//       .then((res) => res.json())
//       .then((data) => {
//         setDummyList([...postList, ...data.posts]);
      
//       })
//       .catch((err) => console.log(err)).finally(()=>setSpinner(false));
//     console.log("spinner Ended here...");
//   }, []);
//   return (
//     <PostContext.Provider value={{ postList: dummyList, addPost, deletePost }}>
//       <div className="main-container">
//         <SideBar
//           activeSidebar={activeSidebar}
//           setActiveSidebar={setActiveSidebar}
//         ></SideBar>
//         <div className="H-F-container">
//           <Header></Header>
//           {activeSidebar === "Home" && <PostList spinner={spinner}></PostList>}
//           {activeSidebar === "Add Post" && <AddPost></AddPost>}

//           <Footer></Footer>
//         </div>
//       </div>
//     </PostContext.Provider>
//   );
// }

// export default App;
// import Footer from "./Components/Footer";
// import Header from "./Components/Header";
// import SideBar from "./Components/SideBar";
// import "./App.css";
// import AddPost from "./Components/AddPost";
// import PostList from "./Components/PostList";
// import { useEffect, useState } from "react";


const App = () => {
        let [count,i,d,r]=useCounter(0)

  return (
    <>
    <p>count:{count}</p>
    <button onClick={i}>++</button>
    <button onClick={d}>--</button>
    <button onClick={r}> Reset</button>
    </>
  )
}

export default App     
import { useCounter } from "./Components/CustomHook"
