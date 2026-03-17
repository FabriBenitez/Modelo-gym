function PiePagina({ nombreGimnasio, rutaLogo, horariosGenerales, enlaceUbicacion, enlaceInstagram }) {
  const anioActual = new Date().getFullYear();

  return (
    <footer className="pie-pagina">
      <div className="contenedor pie-pagina__contenedor">
        <article className="pie-pagina__bloque">
          <a className="pie-pagina__marca" href="#inicio">
            <img className="pie-pagina__logo" src={rutaLogo} alt={`Logo de ${nombreGimnasio}`} width="48" height="48" />
            <span className="pie-pagina__nombre">{nombreGimnasio}</span>
          </a>
          <p className="pie-pagina__texto">Entrenamiento de fuerza y funcional con mentalidad de progreso real.</p>
        </article>

        <article className="pie-pagina__bloque">
          <h2 className="pie-pagina__titulo">Horario resumido</h2>
          <ul className="pie-pagina__lista">
            {horariosGenerales.map((horario) => (
              <li className="pie-pagina__item" key={horario.id}>
                <span>{horario.etiqueta}</span>
                <strong>{horario.horario}</strong>
              </li>
            ))}
          </ul>
        </article>

        <article className="pie-pagina__bloque">
          <h2 className="pie-pagina__titulo">Accesos</h2>
          <ul className="pie-pagina__lista">
            <li className="pie-pagina__item">
              <a className="pie-pagina__enlace" href={enlaceUbicacion} target="_blank" rel="noreferrer noopener">
                Ver ubicacion
              </a>
            </li>
            <li className="pie-pagina__item">
              <a className="pie-pagina__enlace" href={enlaceInstagram} target="_blank" rel="noreferrer noopener">
                Instagram
              </a>
            </li>
          </ul>
        </article>
      </div>
      <p className="pie-pagina__copy">© {anioActual} {nombreGimnasio}. Todos los derechos reservados.</p>
    </footer>
  );
}

export default PiePagina;
