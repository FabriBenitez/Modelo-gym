function Servicios({ tarjetasServicios }) {
  return (
    <section className="seccion servicios" id="servicios" data-revelar aria-labelledby="titulo-servicios">
      <div className="contenedor">
        <header className="seccion__encabezado">
          <p className="seccion__kicker">Servicios principales</p>
          <h2 className="seccion__titulo" id="titulo-servicios">
            Actividades de alto impacto para progresar de verdad
          </h2>
          <p className="seccion__descripcion">
            Solo mostramos actividades confirmadas por el material actual de NESGYM. Esta seccion esta lista para ampliar sin
            tocar la estructura.
          </p>
        </header>
        <div className="servicios__grid">
          {tarjetasServicios.map((servicio) => (
            <article className="servicios__tarjeta" key={servicio.id}>
              <span className="servicios__identificador" aria-hidden="true">
                {servicio.identificador}
              </span>
              <h3 className="servicios__titulo">{servicio.titulo}</h3>
              <p className="servicios__descripcion">{servicio.descripcion}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Servicios;
