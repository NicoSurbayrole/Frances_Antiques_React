import { useState, useEffect } from "react"
import { getAllUsers } from "../utils/user/getAllUsers.js"

export const useUsers = () => {
    const [users, setUsers] = useState([])

    useEffect(() => {
        async function getUsers() {
            try {
                const users = await getAllUsers()
                setUsers(users)
            } catch (err) {
                return err
            }
        }
        getUsers()
    }, [])

    return users
}