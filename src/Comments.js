import { useState, useEffect } from "react"

const commentsApiUrl = 'https://jsonplaceholder.typicode.com/comments'

export default function Comments() {
    const [comments, setComments] = useState([])
    useEffect(function () {

        fetch(commentsApiUrl)

            .then((response) => {
                return response.json()
            })
            .then((json) => {
                setComments(json)
            })

    }, [])

    return (
        <div>
            <ul id="containner-comments">{
                comments.map((item, index) => {
                    return <li>{item.postId} {item.id} {item.name} {item.email} {item.body}</li>
                })
            }</ul>
        </div>
    )
}












