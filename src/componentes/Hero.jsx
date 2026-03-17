function Portada({
  nombreGimnasio,
  frasePrincipal,
  descripcion,
  enlaceWhatsApp,
  enlaceHorarios,
  enlaceUbicacion,
  imagenFondo
}) {
  return (
    <section className="hero" id="inicio" style={{ "--imagen-hero": `url("${imagenFondo}")` }}>
      <div className="contenedor hero__contenido">
        <article className="hero__bloque-principal" data-revelar>
          <p className="hero__etiqueta">Gimnasio | Musculacion y funcional</p>
          <h1 className="hero__titulo">{frasePrincipal}</h1>
          <p className="hero__descripcion">{descripcion}</p>
          <div className="hero__acciones">
            <a className="boton boton--primario" href={enlaceWhatsApp} target="_blank" rel="noreferrer noopener">
              Empeza hoy
            </a>
            <a className="boton boton--secundario" href={enlaceHorarios}>
              Ver horarios
            </a>
          </div>
          <div className="hero__metrica">
            <span className="hero__metrica-numero">+100%</span>
            <span className="hero__metrica-texto">Compromiso con disciplina y progreso continuo</span>
          </div>
        </article>

        <aside className="hero__panel" aria-label="Resumen rapido de NESGYM" data-revelar>
          <p className="hero__panel-titulo">{nombreGimnasio}</p>
          <p className="hero__panel-subtitulo">Zona sur | Entrenamiento intenso</p>
          <ul className="hero__panel-lista">
            <li className="hero__panel-item">Musculacion con enfoque tecnico</li>
            <li className="hero__panel-item">Funcional turno tarde</li>
            <li className="hero__panel-item">Ambiente motivador y profesional</li>
          </ul>
          <a className="hero__panel-enlace" href={enlaceUbicacion} target="_blank" rel="noreferrer noopener">
            Ver ubicacion en Google Maps
          </a>
        </aside>
      </div>
    </section>
  );
}

export default Portada;
