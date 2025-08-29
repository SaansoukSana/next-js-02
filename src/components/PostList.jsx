import { useState } from "react";

import Post from "./Post";
import NewPost from "./NewPost";
import Modal from "./Modal";
import classes from './PostList.module.css'; 

function PostList() {
    const [modalIsVisible, setModelIsVisible] = useState(true)
    const [enteredBody, setEnteredBody] = useState('');
    const [enteredAuthor, setEnteredAuthor] = useState('');

    function hideModelHandler() {
        setModelIsVisible(false);
    }

    function bodyChangeHandler(event) {
        setEnteredBody(event.target.value);
    }

    function authorChangeHandler(event) {
        setEnteredAuthor(event.target.value);
    }

    let modelContent;

    if (modalIsVisible) {
        modelContent = <Modal onClose={hideModelHandler}>
            <NewPost onBodyChange={bodyChangeHandler} onAuthorChange={authorChangeHandler} />
        </Modal>
    }

  return (
    <>
        {modelContent}
        <ul className={classes.posts}>
            <Post author={enteredAuthor} body={enteredBody} />
            <Post author="Saansouk" body="Check out the full course"/>
        </ul>
    </>
  )
}

export default PostList