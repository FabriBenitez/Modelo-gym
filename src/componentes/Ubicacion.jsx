function Ubicacion({ zonaReferencia, enlaceUbicacion, enlaceMapaEmbebido }) {
  return (
    <section className="seccion ubicacion" id="ubicacion" data-revelar aria-labelledby="titulo-ubicacion">
      <div className="contenedor ubicacion__contenedor">
        <article className="ubicacion__info">
          <p className="seccion__kicker">Ubicacion</p>
          <h2 className="seccion__titulo" id="titulo-ubicacion">
            Llega facil a NESGYM y empeza a entrenar hoy
          </h2>
          <p className="ubicacion__texto">
            Referencia de zona: <strong>{zonaReferencia}</strong>
          </p>
          <p className="ubicacion__texto">
            Abre Google Maps para obtener rutas actualizadas y llegar directo al gimnasio.
          </p>
          <a className="boton boton--primario" href={enlaceUbicacion} target="_blank" rel="noreferrer noopener">
            Abrir ubicacion
          </a>
        </article>

        <aside className="ubicacion__mapa">
          <iframe
            className="ubicacion__iframe"
            src={enlaceMapaEmbebido}
            title="Mapa de ubicacion de NESGYM en Bosques"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </aside>
      </div>
    </section>
  );
}

export default Ubicacion;
