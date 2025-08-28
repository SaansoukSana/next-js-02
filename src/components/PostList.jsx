import Post from "./Post";
import classes from './PostList.module.css'; 

function PostList() {
  return (
    <ul className={classes.posts}>
        <li><Post author="Sana" body="React.js is awesome!" /></li>
        <li><Post author="Saansouk" body="Check out the full course"/></li>
    </ul>
  )
}

export default PostList