import { useEffect, useState } from "react";

function Encabezado({ nombreGimnasio, rutaLogo, enlacesNavegacion, enlaceWhatsApp }) {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [encabezadoCompacto, setEncabezadoCompacto] = useState(false);

  useEffect(() => {
    const manejarScroll = () => {
      setEncabezadoCompacto(window.scrollY > 24);
    };

    manejarScroll();
    window.addEventListener("scroll", manejarScroll, { passive: true });

    return () => window.removeEventListener("scroll", manejarScroll);
  }, []);

  useEffect(() => {
    const manejarPantalla = () => {
      if (window.innerWidth >= 960) {
        setMenuAbierto(false);
      }
    };

    window.addEventListener("resize", manejarPantalla);
    return () => window.removeEventListener("resize", manejarPantalla);
  }, []);

  const alternarMenu = () => setMenuAbierto((estadoActual) => !estadoActual);
  const cerrarMenu = () => setMenuAbierto(false);

  return (
    <header className={`encabezado ${encabezadoCompacto ? "encabezado--compacto" : ""}`}>
      <div className="contenedor encabezado__contenedor">
        <a className="encabezado__marca" href="#inicio" onClick={cerrarMenu}>
          <img
            className="encabezado__logo"
            src={rutaLogo}
            alt={`Logo de ${nombreGimnasio} con una pesa en alto contraste`}
            width="52"
            height="52"
          />
          <span className="encabezado__nombre">{nombreGimnasio}</span>
        </a>

        <button
          className={`encabezado__boton-menu ${menuAbierto ? "encabezado__boton-menu--activo" : ""}`}
          type="button"
          aria-label="Abrir menu principal"
          aria-expanded={menuAbierto}
          aria-controls="menu-principal"
          onClick={alternarMenu}
        >
          <span className="encabezado__linea" />
          <span className="encabezado__linea" />
          <span className="encabezado__linea" />
        </button>

        <nav
          className={`encabezado__navegacion ${menuAbierto ? "encabezado__navegacion--abierta" : ""}`}
          aria-label="Navegacion principal"
        >
          <ul className="encabezado__lista" id="menu-principal">
            {enlacesNavegacion.map((enlace) => (
              <li className="encabezado__item" key={enlace.id}>
                <a className="encabezado__enlace" href={`#${enlace.idSeccion}`} onClick={cerrarMenu}>
                  {enlace.etiqueta}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a className="boton boton--primario encabezado__cta" href={enlaceWhatsApp} target="_blank" rel="noreferrer noopener">
          Consulta por WhatsApp
        </a>
      </div>
    </header>
  );
}

export default Encabezado;
