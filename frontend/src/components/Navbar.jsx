import { NavLink, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import logoImg from "../assets/logo.jpg";
import { auth } from "../utils/api";

export default function Navbar() {
  const [isLogged, setIsLogged] = useState(!!auth.getToken());
  const location = useLocation();

 
  useEffect(() => {
    setIsLogged(!!auth.getToken());
  }, [location.pathname]);

  function logout() {
    auth.clear();
    setIsLogged(false);
    window.location.href = "/";
  }

  return (
    <header className="nav">
      <div className="nav-inner">
        <NavLink to="/" className="brand brandLogo" aria-label="Japoneko">
          <img src={logoImg} alt="Japoneko" />
        </NavLink>

        <nav className="links">
         
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `navLink ${isActive ? "active" : ""}`
            }
          >
            Home
          </NavLink>

         
          <div className="navDropdown">
            <NavLink
              to="/itinerarios"
              className={({ isActive }) =>
                "navLink" +
                (isActive ||
                location.pathname.startsWith("/itinerarios/")
                  ? " active"
                  : "")
              }
            >
              Itinerarios
            </NavLink>

            <div className="dropdownMenu">
              <NavLink
                to="/itinerarios/tohoku-15-dias"
                className="dropdownItem"
              >
                Tohoku en 15 días
              </NavLink>

              <div className="dropdownDivider" />

              <NavLink
                to="/itinerarios/kyushu-12-dias"
                className="dropdownItem"
              >
                Kyushu en 12 días
              </NavLink>

              <div className="dropdownDivider" />

              <NavLink
                to="/itinerarios/hokkaido-7-dias"
                className="dropdownItem"
              >
                Hokkaido en 7 días
              </NavLink>
            </div>
          </div>

         
          <NavLink
            to="/recomendador"
            className={({ isActive }) =>
              "navLink" + (isActive ? " active" : "")
            }
          >
            Recomendador
          </NavLink>

        
          <NavLink
            to="/sobre"
            className={({ isActive }) =>
              "navLink" + (isActive ? " active" : "")
            }
          >
            Sobre
          </NavLink>

       
          {!isLogged ? (
            <div className="navAuth">
              <NavLink to="/login" className="navBtnGhost">
                Login
              </NavLink>

              <NavLink to="/register" className="navBtnPrimary">
                Registro
              </NavLink>
            </div>
          ) : (
            <div className="navAuth">
              <NavLink to="/perfil" className="navBtnGhost">
                Perfil
              </NavLink>

              <button
                type="button"
                onClick={logout}
                className="navBtnGhost"
                style={{ cursor: "pointer" }}
              >
                Logout
              </button>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
