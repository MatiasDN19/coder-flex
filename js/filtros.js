console.log("JS conectado");

const estado = document.getElementById("estado-filtros");
const productos = document.querySelectorAll(".grid-item");

// filtros activos
let marcaActiva = "all";
let estiloActivo = "all";

// botones marca
const botonesMarca = document.querySelectorAll("[data-marca]");
botonesMarca.forEach(btn => {
  btn.addEventListener("click", () => {
    marcaActiva = btn.dataset.marca;

    botonesMarca.forEach(b => b.classList.remove("activo"));
    btn.classList.add("activo");

    filtrar();
  });
});

// botones estilo
const botonesEstilo = document.querySelectorAll("[data-estilo]");
botonesEstilo.forEach(btn => {
  btn.addEventListener("click", () => {
    estiloActivo = btn.dataset.estilo;

    botonesEstilo.forEach(b => b.classList.remove("activo"));
    btn.classList.add("activo");

    filtrar();
  });
});

// función filtro
function filtrar() {
  let contador = 0;

  productos.forEach(producto => {
    const marca = producto.dataset.marca;
    const estilo = producto.dataset.estilo;

    const coincideMarca =
      marcaActiva === "all" || marca === marcaActiva;

    const coincideEstilo =
      estiloActivo === "all" || estilo === estiloActivo;

    if (coincideMarca && coincideEstilo) {
      producto.classList.remove("oculto");
      producto.style.display = "flex";
      contador++;
    } else {
      producto.classList.add("oculto");

      setTimeout(() => {
        if (producto.classList.contains("oculto")) {
          producto.style.display = "none";
        }
      }, 300);
    }
  });

  // TEXTO
  const marcaTexto = marcaActiva === "all" ? "Todos" : marcaActiva;
  const estiloTexto = estiloActivo === "all" ? "Todos" : estiloActivo;

  function capitalizar(texto) {
    return texto
      .replace("-", " ")
      .replace(/\b\w/g, l => l.toUpperCase());
  }

  estado.textContent = `Mostrando: ${capitalizar(marcaTexto)} / ${capitalizar(estiloTexto)} (${contador} productos)`;
}