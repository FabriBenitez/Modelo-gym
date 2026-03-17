function Galeria({ imagenesGaleria }) {
  return (
    <section className="seccion galeria" id="galeria" data-revelar aria-labelledby="titulo-galeria">
      <div className="contenedor">
        <header className="seccion__encabezado">
          <p className="seccion__kicker">Galeria</p>
          <h2 className="seccion__titulo" id="titulo-galeria">
            Visuales reales de NESGYM y su identidad deportiva
          </h2>
        </header>

        <div className="galeria__grid">
          {imagenesGaleria.map((imagen, indice) => (
            <article
              className={`galeria__item ${imagen.variante ? `galeria__item--${imagen.variante}` : ""}`}
              key={imagen.id}
            >
              <figure className="galeria__figura">
                <img
                  className="galeria__imagen"
                  src={imagen.ruta}
                  alt={imagen.alt}
                  loading={indice === 0 ? "eager" : "lazy"}
                  decoding="async"
                  width="800"
                  height="800"
                />
                <figcaption className="galeria__capa">
                  <p className="galeria__titulo">{imagen.titulo}</p>
                  <p className="galeria__texto">{imagen.descripcion}</p>
                </figcaption>
              </figure>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Galeria;
