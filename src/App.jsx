import { Navbar } from "./components/navbar/nav/Navbar.jsx"
import { Footer } from "./components/footer/footerContain/Footer.jsx"
import { AdminRouteProtected } from "./components/ProtectedRout/AdminProtected/AdminRouteProtected.jsx"
import { HomeScreen } from "./screens/HomeScreen.jsx"
import { ProductosScreen } from "./screens/ProductosScreen.jsx"
import { SingleProductScreen } from "./screens/SingleProductScreen.jsx"
import { NosotrosScreen } from "./screens/NosotrosScreen.jsx"
import { ContactoScreen } from "./screens/ContactoScreen.jsx"
import { NotFoundScreen } from "./screens/NotFoundScreen.jsx"
import { AdminScreen } from "./screens/AdminScreen.jsx"
import { Route, Routes } from "react-router"

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomeScreen />} />
        <Route path="/productos" element={<ProductosScreen />} />
        <Route path="/producto/:id" element={<SingleProductScreen />} />
        <Route path="/aboutUs" element={<NosotrosScreen />} />
        <Route path="/contacto" element={<ContactoScreen />} />
        <Route path="/admin" element={<AdminRouteProtected><AdminScreen /></AdminRouteProtected>} />
        <Route path="/*" element={<NotFoundScreen />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
