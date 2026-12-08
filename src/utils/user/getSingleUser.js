import { getAllUsers } from "./getAllUsers.js"

export const getSingleUser = async (email, password) => {
    const users = await getAllUsers()
    return users.find((user) => user.email === email && user.password === password)
}