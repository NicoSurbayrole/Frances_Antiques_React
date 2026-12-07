import { Navbar } from "./components/navbar/nav/Navbar.jsx"
import { Home } from "./components/Home/HomeRender/Home.jsx"
import { Productos } from "./components/Productos/ProductsRender/Productos.jsx"
import { Nosotros } from "./components/aboutUs/nosotros/Nosotros.jsx"
import { Contacto } from "./components/Contacto/ContactoRender/Contacto.jsx"
import { Footer } from "./components/footer/footerContain/Footer.jsx"
import { NotFound } from "./components/error/notfound/NostFound.jsx"
import { Route, Routes } from "react-router"
import { SingleProduts } from "./components/Productos/SingleProducts/SingleProducts.jsx"

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/productos" element={<Productos />} />
        <Route path="/producto/:id" element={<SingleProduts />} />
        <Route path="/aboutUs" element={<Nosotros />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/*" element={<NotFound />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
