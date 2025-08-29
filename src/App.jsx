import { useState } from "react";

import MainHeader from "./components/MainHeader";
import PostList from "./components/PostList";

function App() {
  const [modalIsVisible, setModelIsVisible] = useState(false)

  function showModelHandler() {
        setModelIsVisible(true);
  }

  function hideModelHandler() {
        setModelIsVisible(false);
  }
  return (
    <>
      <MainHeader onCreatePost={showModelHandler} />
      <main>
        <PostList 
          isPosting={modalIsVisible}
          onStopPosting={hideModelHandler} 
        />
      </main>
    </>
  );
}

export default App;
