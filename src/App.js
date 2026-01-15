
import './App.css';
import Users from './Users';
import Posts from './Posts';
import Comments from './Comments'
import PostTemplate from './PostTemplate';
import SinglePost from './SinglePost';
import { useState } from 'react';






export default function App() {

  // const [anun, setAnun] = useState("dave")

  return (
    
    <div>
      {/* <SinglePost /> */}
      <p>~~~~~~</p>
      <Posts />
      {/* <Users /> */}
      {/* <Comments /> */}
      {/* <ul id="containner-posts"></ul> */}
      {/* <ul id="containner-users"></ul>
      <ul id="containner-comments"></ul> */}
      {/* <PostTemplate anun={anun} /> */}
    </div>

  );
}



