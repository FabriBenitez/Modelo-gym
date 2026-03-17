function LlamadoAccion({ enlaceWhatsApp, enlaceInstagram }) {
  return (
    <section className="seccion llamado-accion" id="sumate" data-revelar aria-labelledby="titulo-cta-final">
      <div className="contenedor llamado-accion__contenedor">
        <h2 className="llamado-accion__titulo" id="titulo-cta-final">
          Sumate a NESGYM y activa tu cambio hoy
        </h2>
        <p className="llamado-accion__texto">
          Consulta por horarios y clases. Da el primer paso con una rutina que te empuje a superarte.
        </p>
        <div className="llamado-accion__acciones">
          <a className="boton boton--primario" href={enlaceWhatsApp} target="_blank" rel="noreferrer noopener">
            Consultanos por WhatsApp
          </a>
          <a className="boton boton--secundario" href={enlaceInstagram} target="_blank" rel="noreferrer noopener">
            Ver Instagram
          </a>
        </div>
      </div>
    </section>
  );
}

export default LlamadoAccion;
