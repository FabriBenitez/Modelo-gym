import { useEffect } from "react";

function useAnimacionEntrada() {
  useEffect(() => {
    const elementos = document.querySelectorAll("[data-revelar]");

    if (!("IntersectionObserver" in window)) {
      elementos.forEach((elemento) => elemento.classList.add("seccion--visible"));
      return undefined;
    }

    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) {
            entrada.target.classList.add("seccion--visible");
            observador.unobserve(entrada.target);
          }
        });
      },
      {
        threshold: 0.22,
        rootMargin: "0px 0px -40px 0px"
      }
    );

    elementos.forEach((elemento) => observador.observe(elemento));

    return () => observador.disconnect();
  }, []);
}

export default useAnimacionEntrada;
