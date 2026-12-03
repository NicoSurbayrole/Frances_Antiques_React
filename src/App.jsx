import { Nosotros } from "./components/aboutUs/nosotros/Nosotros.jsx"
import { Footer } from "./components/footer/footerContain/Footer.jsx"
import { Hero } from "./components/hero/heroRender/Hero.jsx"
import { Navbar } from "./components/navbar/nav/Navbar.jsx"
import { Route, Routes } from "react-router-dom"

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/aboutUs" element={<Nosotros />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
