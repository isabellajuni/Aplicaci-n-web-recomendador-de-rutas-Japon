import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";

import Home from "./pages/Home.jsx";
import Itinerarios from "./pages/Itinerarios.jsx";
import Tohoku15 from "./pages/Tohoku15.jsx";
import Kyushu12 from "./pages/Kyushu12.jsx";
import Hokkaido7 from "./pages/Hokkaido7.jsx";
import Recomendador from "./pages/Recomendador.jsx";
import Sobre from "./pages/Sobre.jsx";
import NotFound from "./pages/NotFound.jsx";
import Login from "./pages/login.jsx";
import Register from "./pages/register.jsx";
import Perfil from "./pages/perfil.jsx";
import RutaGuardada from "./pages/rutaguardada.jsx";

export default function App() {
  return (
    <div className="page">
      <Navbar />

      <main className="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/itinerarios" element={<Itinerarios />} />
          <Route path="/itinerarios/tohoku-15-dias" element={<Tohoku15 />} />
          <Route path="/itinerarios/kyushu-12-dias" element={<Kyushu12 />} />
          <Route path="/itinerarios/hokkaido-7-dias" element={<Hokkaido7 />} />
          <Route path="/recomendador" element={<Recomendador />} />
          <Route path="/sobre" element={<Sobre />} />
          <Route path="*" element={<NotFound />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/perfil" element={<Perfil />} />
          <Route path="/ruta/:id" element={<RutaGuardada />} />
                  
          
        </Routes>
      </main>

      <footer className="footer">
        <div className="container footerRow">
          <span className="muted">© 2026 — TFG Recomendador de rutas</span>
          <span className="muted">Privacidad · Cookies · Contacto</span>
        </div>
      </footer>
    </div>
  );
}
