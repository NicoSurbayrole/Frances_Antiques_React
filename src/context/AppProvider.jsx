import { ProductosProvider } from "./Productos/ProductosProvider"
import { UserProvider } from "./User/UserProvider"

export const AppProvider = ({ children }) => {
    return (
        <UserProvider>
            <ProductosProvider>
                {children}
            </ProductosProvider>
        </UserProvider>
    )
}