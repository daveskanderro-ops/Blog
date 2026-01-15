import { useState, useEffect } from "react"
import PostTemplate from "./PostTemplate"



const postApiUrl = 'https://jsonplaceholder.typicode.com/posts'

export default function Posts() {
 
    //
    const [posts, setPosts] = useState([])
    useEffect(function () {

        fetch(postApiUrl)

            .then((response) => {
                return response.json()
            })
            .then((json) => {
                setPosts(json)
            })

    }, [])

    return (
        <div>
            
            <ul id="containner-posts">{
                posts.map((item, index) => {
                    // return <li>{item.id} +++ {item.title} +++ {item.body}</li>
                    return <li>
                         <PostTemplate
                                        title={item.title}
                                        id={item.id}
                                        body={item.body}/>
                    </li>
                })
            }</ul>

          
        </div>
    )

}





