$(document).ready(function () {

  const animales = [
    {
      nombre: "León",
      categoria: "Mamífero",
      imagen: "https://images.unsplash.com/photo-1546182990-dffeafbe841d?auto=format&fit=crop&w=900&q=80",
      descripcion: "El león es un mamífero carnívoro conocido como el rey de la selva. Vive en manadas y habita principalmente en sabanas africanas."
    },
    {
      nombre: "Águila",
      categoria: "Ave",
      imagen: "https://images.unsplash.com/photo-1611689342806-0863700ce1e4?auto=format&fit=crop&w=900&q=80",
      descripcion: "El águila es un ave rapaz con excelente visión, gran velocidad y fuertes garras, utilizada como símbolo de fuerza y libertad."
    },
    {
      nombre: "Delfín",
      categoria: "Acuático",
      imagen: "https://images.unsplash.com/photo-1607153333879-c174d265f1d2?auto=format&fit=crop&w=900&q=80",
      descripcion: "El delfín es un mamífero marino inteligente y sociable. Se comunica mediante sonidos y suele vivir en grupos."
    },
    {
      nombre: "Mariposa",
      categoria: "Insecto",
      imagen: "https://images.unsplash.com/photo-1507371341162-763b5e419408?auto=format&fit=crop&w=900&q=80",
      descripcion: "La mariposa es un insecto que pasa por un proceso de metamorfosis. Es reconocida por sus alas coloridas y delicadas."
    },
    {
      nombre: "Tigre",
      categoria: "Mamífero",
      imagen: "https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&w=900&q=80",
      descripcion: "El tigre es uno de los felinos más grandes del mundo. Se caracteriza por su pelaje anaranjado con rayas negras."
    },
    {
      nombre: "Pingüino",
      categoria: "Ave",
      imagen: "https://images.unsplash.com/photo-1551986782-d0169b3f8fa7?auto=format&fit=crop&w=900&q=80",
      descripcion: "El pingüino es un ave que no vuela, pero es excelente nadadora. Habita principalmente en regiones frías del hemisferio sur."
    }
  ];

  function cargarAnimales(lista) {
    $("#contenedorAnimales").empty();

    if (lista.length === 0) {
      $("#contenedorAnimales").html(`
        <div class="col-12">
          <div class="no-results">
            <h5>No se encontraron resultados</h5>
            <p>Intenta buscar otro animal o categoría.</p>
          </div>
        </div>
      `);
      return;
    }

    lista.forEach((animal, index) => {
      $("#contenedorAnimales").append(`
        <div class="col-md-4">
          <div class="card animal-card">
            <img src="${animal.imagen}" class="card-img-top" alt="${animal.nombre}">
            <div class="card-body">
              <span class="badge text-bg-success mb-2">${animal.categoria}</span>
              <h5 class="card-title fw-bold">${animal.nombre}</h5>
              <p class="card-text">${animal.descripcion.substring(0, 95)}...</p>
              <button class="btn btn-custom btn-ver-detalle" data-index="${index}">
                Ver detalle <i class="bi bi-eye"></i>
              </button>
            </div>
          </div>
        </div>
      `);
    });
  }

  cargarAnimales(animales);

  $("#txtBuscar").on("keyup", function () {
    const texto = $(this).val().toLowerCase();

    const resultados = animales.filter(animal =>
      animal.nombre.toLowerCase().includes(texto) ||
      animal.categoria.toLowerCase().includes(texto)
    );

    cargarAnimales(resultados);
  });

  $(document).on("click", ".btn-ver-detalle", function () {
    const index = $(this).data("index");
    const animal = animales[index];

    $("#modalTitulo").text(animal.nombre);
    $("#modalImagen").attr("src", animal.imagen);
    $("#modalDescripcion").text(animal.descripcion);
    $("#modalCategoria").text(animal.categoria);

    const modal = new bootstrap.Modal(document.getElementById("modalAnimal"));
    modal.show();
  });

});
