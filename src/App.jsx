import { Nosotros } from "./components/aboutUs/nosotros/Nosotros.jsx"
import { Footer } from "./components/footer/footerContain/Footer.jsx"
import { Hero } from "./components/hero/heroRender/Hero.jsx"
import { Navbar } from "./components/navbar/nav/Navbar.jsx"
import { NotFound } from "./components/error/notfound/NostFound.jsx"
import { Route, Routes } from "react-router-dom"
import { Contacto } from "./components/Contacto/ContactoRender/Contacto.jsx"

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/aboutUs" element={<Nosotros />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/*" element={<NotFound/>} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
