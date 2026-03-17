import { useEffect } from "react";

function useParallaxSuave(selectorObjetivo = ".hero") {
  useEffect(() => {
    const elementoObjetivo = document.querySelector(selectorObjetivo);

    if (!elementoObjetivo) {
      return undefined;
    }

    let idAnimacion = null;

    const actualizarParallax = () => {
      const desplazamiento = Math.min(window.scrollY * 0.2, 80);
      elementoObjetivo.style.setProperty("--desplazamiento-hero", `${desplazamiento}px`);
      idAnimacion = null;
    };

    const manejarScroll = () => {
      if (idAnimacion === null) {
        idAnimacion = window.requestAnimationFrame(actualizarParallax);
      }
    };

    manejarScroll();
    window.addEventListener("scroll", manejarScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", manejarScroll);
      if (idAnimacion !== null) {
        window.cancelAnimationFrame(idAnimacion);
      }
    };
  }, [selectorObjetivo]);
}

export default useParallaxSuave;
