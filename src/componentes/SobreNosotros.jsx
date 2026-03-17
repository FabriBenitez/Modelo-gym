function SobreNosotros({ textoPrincipal, textoSecundario }) {
  return (
    <section className="seccion sobre" id="sobre" data-revelar aria-labelledby="titulo-sobre">
      <div className="contenedor">
        <article className="sobre__contenido">
          <header className="sobre__encabezado">
            <p className="seccion__kicker">Sobre NESGYM</p>
            <h2 className="seccion__titulo" id="titulo-sobre">
              Fuerza, disciplina y enfoque en cada entrenamiento
            </h2>
          </header>
          <p className="sobre__texto">{textoPrincipal}</p>
          <p className="sobre__texto sobre__texto--secundario">{textoSecundario}</p>
        </article>
      </div>
    </section>
  );
}

export default SobreNosotros;
