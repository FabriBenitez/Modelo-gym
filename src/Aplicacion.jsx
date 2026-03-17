import Encabezado from "./componentes/Encabezado";
import Portada from "./componentes/Hero";
import SobreNosotros from "./componentes/SobreNosotros";
import Servicios from "./componentes/Servicios";
import Horarios from "./componentes/Horarios";
import Galeria from "./componentes/Galeria";
import Beneficios from "./componentes/Beneficios";
import Ubicacion from "./componentes/Ubicacion";
import LlamadoAccion from "./componentes/LlamadoAccion";
import PiePagina from "./componentes/PiePagina";
import {
  beneficiosNesgym,
  clasesFuncional,
  enlacesNavegacion,
  horariosGenerales,
  imagenesGaleria,
  informacionSitio,
  recursosVisuales,
  tarjetasServicios
} from "./datos/contenido";
import useAnimacionEntrada from "./hooks/useAnimacionEntrada";
import useParallaxSuave from "./hooks/useParallaxSuave";

function Aplicacion() {
  useAnimacionEntrada();
  useParallaxSuave(".hero");

  return (
    <>
      <a className="enlace-saltar" href="#contenido-principal">
        Saltar al contenido principal
      </a>
      <Encabezado
        nombreGimnasio={informacionSitio.nombreGimnasio}
        rutaLogo={recursosVisuales.logo}
        enlacesNavegacion={enlacesNavegacion}
        enlaceWhatsApp={informacionSitio.enlaceWhatsApp}
      />
      <main className="principal" id="contenido-principal">
        <Portada
          nombreGimnasio={informacionSitio.nombreGimnasio}
          frasePrincipal={informacionSitio.frasePrincipal}
          descripcion={informacionSitio.descripcionPortada}
          enlaceWhatsApp={informacionSitio.enlaceWhatsApp}
          enlaceHorarios="#horarios"
          enlaceUbicacion={informacionSitio.enlaceUbicacion}
          imagenFondo={recursosVisuales.portada}
        />
        <SobreNosotros
          textoPrincipal={informacionSitio.descripcionSobre}
          textoSecundario={informacionSitio.descripcionSobreSecundaria}
        />
        <Servicios tarjetasServicios={tarjetasServicios} />
        <Horarios
          horariosGenerales={horariosGenerales}
          clasesFuncional={clasesFuncional}
          imagenHorarioGeneral={recursosVisuales.horarioGeneral}
          imagenHorarioFuncional={recursosVisuales.horarioFuncional}
        />
        <Galeria imagenesGaleria={imagenesGaleria} />
        <Beneficios beneficiosNesgym={beneficiosNesgym} />
        <Ubicacion
          zonaReferencia={informacionSitio.zonaReferencia}
          enlaceUbicacion={informacionSitio.enlaceUbicacion}
          enlaceMapaEmbebido={informacionSitio.enlaceMapaEmbebido}
        />
        <LlamadoAccion
          enlaceWhatsApp={informacionSitio.enlaceWhatsApp}
          enlaceInstagram={informacionSitio.enlaceInstagram}
        />
      </main>
      <PiePagina
        nombreGimnasio={informacionSitio.nombreGimnasio}
        rutaLogo={recursosVisuales.logo}
        horariosGenerales={horariosGenerales}
        enlaceUbicacion={informacionSitio.enlaceUbicacion}
        enlaceInstagram={informacionSitio.enlaceInstagram}
      />
    </>
  );
}

export default Aplicacion;
