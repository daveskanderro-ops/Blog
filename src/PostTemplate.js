import './PostTemplate.css';
import userImage from './assets/images.png'
import SinglePost from './SinglePost.js'

import { useContext } from 'react';

import { SinglePostContext } from './SinglePost.js';


export default function PostTemplate(props) {



    return (
        <div className='post-main'>
            <div className='PostSection' >
                <p className='post-title'>Title - {`${props.title}`} </p>
                <p className='post-body'>Body - {`${props.body}`} </p>
            </div>
            
            <div className='user-section'>
                <button className='user-info'>
                    <img src={userImage} className='user-image' />
                    <p className='user-name'>UserName</p>
                </button>
                <div className='comment-section'>
                    <p className='user-comment'>Comment- laudantium </p>
                </div>
                {/* <button className='showMore'>more comments</button> */}
            </div>
            
        </div>
    )   
}






// import './PostTemplate.css';
// import userImage from './assets/images.png'
// import SinglePost from './SinglePost.js'

// import { useContext } from 'react';

// import { SinglePostContext } from './SinglePost.js';


// export default function PostTemplate(props) {



//     return (
//         <div className='post-main'>
//             <div className='PostSection' >
//                 <p className='post-title'>Title - {`${props.anun}`} </p>
//                 {/* <p className='post-title'>Title - {`${props.anun}`} </p> */}

//                 <p className='post-body'>Body -  </p>
//             </div>
         

//             <div className='user-section'>
//                 <button className='user-info'>
//                     <img src={userImage} className='user-image' />
//                     <p className='user-name'>UserName</p>
//                 </button>
//                 <div className='comment-section'>
//                     <p className='user-comment'>Comment- laudantium </p>
//                 </div>
//                 {/* <button className='showMore'>more comments</button> */}
//             </div>
            
//         </div>
//     )   
// }
