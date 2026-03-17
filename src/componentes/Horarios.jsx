function Horarios({ horariosGenerales, clasesFuncional, imagenHorarioGeneral, imagenHorarioFuncional }) {
  return (
    <section className="seccion horarios" id="horarios" data-revelar aria-labelledby="titulo-horarios">
      <div className="contenedor">
        <header className="seccion__encabezado">
          <p className="seccion__kicker">Horarios</p>
          <h2 className="seccion__titulo" id="titulo-horarios">
            Organiza tu semana y entrena con constancia
          </h2>
        </header>

        <div className="horarios__grid">
          <article className="horarios__tarjeta horarios__tarjeta--general">
            <h3 className="horarios__titulo">Horario general</h3>
            <ul className="horarios__lista">
              {horariosGenerales.map((horario) => (
                <li className="horarios__item" key={horario.id}>
                  <span className="horarios__dia">{horario.etiqueta}</span>
                  <strong className="horarios__hora">{horario.horario}</strong>
                </li>
              ))}
            </ul>
            <img
              className="horarios__imagen"
              src={imagenHorarioGeneral}
              alt="Zona de entrenamiento de fuerza con maquinas en ambiente oscuro"
              loading="lazy"
              decoding="async"
              width="1000"
              height="1500"
            />
          </article>

          <article className="horarios__tarjeta horarios__tarjeta--funcional">
            <h3 className="horarios__titulo">Funcional | Turno tarde</h3>
            <p className="horarios__dias">{clasesFuncional.dias}</p>
            <div className="horarios__turnos">
              {clasesFuncional.turnos.map((turno) => (
                <span className="horarios__turno" key={turno}>
                  {turno}
                </span>
              ))}
            </div>
            <img
              className="horarios__imagen horarios__imagen--cuadrada"
              src={imagenHorarioFuncional}
              alt="Sector funcional con anillas y equipamiento para entrenamiento"
              loading="lazy"
              decoding="async"
              width="800"
              height="1200"
            />
          </article>
        </div>
      </div>
    </section>
  );
}

export default Horarios;
