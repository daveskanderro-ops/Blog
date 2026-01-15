import { useState, useEffect } from "react"
import PostTemplate from "./PostTemplate"


const postApiUrl = 'https://jsonplaceholder.typicode.com/posts/1'

export default function SinglePost() {

    const [singlePost, setSinglePost] = useState([])
    useEffect(function () {

        fetch(postApiUrl)

            .then((response) => {
                return response.json()
            })
            .then((json) => {
                setSinglePost(json)
            })

    }, [])



    return (

        <div>
            <PostTemplate
                title={singlePost.title}
                id={singlePost.id}
                body={singlePost.body}
            />
            {/* <p>{singlePost.title}</p> 
              <p>{singlePost.id}</p>     
              <p>{singlePost.userId}</p> 
              <p>{singlePost.body}</p>  */}
        </div>
    )

}



