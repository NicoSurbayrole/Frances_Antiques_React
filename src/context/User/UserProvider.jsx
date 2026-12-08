import { UserContext } from "./UserContext.jsx"
import { useUsers } from "../../hooks/useUsers.js"
import { useState } from "react"

export const UserProvider = ({ children }) => {
    const users = useUsers()
    const [user, setUser] = useState(null)

    return (
        <UserContext.Provider value={{ users, user, setUser }}>
            {children}
        </UserContext.Provider>
    )
}