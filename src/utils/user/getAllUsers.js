export const getAllUsers = async () => {
    try {

        const res = await fetch("/users.json")

        if (!res.ok) {
            throw new Error("Error al obtener los usuarios")
        }

        const users = await res.json()

        return users;
    } catch (err) {
        console.error(err)
        return [];
    }
}