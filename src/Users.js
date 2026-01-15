import { useState, useEffect } from "react"

const usersApiUrl = 'https://jsonplaceholder.typicode.com/users'

export default function Users() {
    const [users, setUsers] = useState([])
    useEffect(function () {

        fetch(usersApiUrl)

            .then((response) => {
                return response.json()
            })
            .then((json) => {
                setUsers(json)
            })

    }, [])

    return (
        <div>
            <ul id="containner-users">{
                users.map((item, index) => {
                    return <li>{item.id} {item.name}</li>
                })
            }</ul>
        </div>
    )
}












