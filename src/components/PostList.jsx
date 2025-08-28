import Post from "./Post";
import NewPost from "./NewPost";
import classes from './PostList.module.css'; 

function PostList() {
  return (
    <>
        <NewPost />
        <ul className={classes.posts}>
            <li><Post author="Sana" body="React.js is awesome!" /></li>
            <li><Post author="Saansouk" body="Check out the full course"/></li>
        </ul>
    </>
  )
}

export default PostList