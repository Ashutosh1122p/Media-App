const Post = ({ post }) => {
  let { deletePost } = useContext(PostContext);
  return (
    <div className="card w-75 mx-5 my-3 bg-" style={{ width: "71rem" }}>
      <div className="card-body">
        <h5 className="card-title">
          {" "}
          {post.title}
          <span
            className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger fs-5"
            onClick={() => deletePost(post.id)}
          >
            <span className="visually-hidden">unread messages</span>
            <AiFillDelete />
          </span>
        </h5>
        <p className="card-text"> Views: {post.views} </p>
        <p className="card-text"> {post.body} </p>

        <button type="button" className="btn btn-primary position-relative">
          Likes
          <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
            {post.reactions.likes}
            <span className="visually-hidden">unread messages</span>
          </span>
        </button>

        <button
          type="button"
          className="btn btn-primary position-relative mx-5"
        >
          Dislikes
          <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
            {post.reactions.dislikes}
            <span className="visually-hidden">unread messages</span>
          </span>
        </button>
        <br />
        {post.tags.map((tag) => (
          <span key={tag} className="btn btn-primary badge m-2 mx-2">
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
};

export default Post;
import { useContext } from "react";
import { AiFillDelete } from "react-icons/ai";
import PostContext from "./Store/PostDataStore";
