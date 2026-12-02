import { Nosotros } from "./components/aboutUs/nosotros/Nosotros.jsx"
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
    </>
  )
}

export default App
