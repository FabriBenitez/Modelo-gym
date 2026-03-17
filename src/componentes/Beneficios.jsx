function Beneficios({ beneficiosNesgym }) {
  return (
    <section className="seccion beneficios" id="beneficios" data-revelar aria-labelledby="titulo-beneficios">
      <div className="contenedor">
        <header className="seccion__encabezado">
          <p className="seccion__kicker">Beneficios</p>
          <h2 className="seccion__titulo" id="titulo-beneficios">
            Razones concretas para entrenar en NESGYM
          </h2>
        </header>

        <div className="beneficios__grid">
          {beneficiosNesgym.map((beneficio) => (
            <article className="beneficios__tarjeta" key={beneficio.id}>
              <h3 className="beneficios__titulo">{beneficio.titulo}</h3>
              <p className="beneficios__descripcion">{beneficio.descripcion}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Beneficios;
