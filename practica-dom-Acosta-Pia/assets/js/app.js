const personajes = [
{ id: 1, nombre: "A-Bomb", imagen:
"https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/1-a-bomb.jpg" },
{ id: 2, nombre: "Abe Sapien", imagen:
"https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/2-abe-sapien.jpg" },
{ id: 3, nombre: "Abin Sur", imagen:
"https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/3-abin-sur.jpg" },
{ id: 4, nombre: "Abomination", imagen:
"https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/4-abomination.jpg" },
{ id: 5, nombre: "Abraxas", imagen:
"https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/5-abraxas.jpg" },
];

const rowContainer = document.querySelector("#cargaPersonajes");

const cargarPersonajes = (arregloDePersonajes) => {
    rowContainer.innerHTML = "";

    arregloDePersonajes.forEach(personaje => {
      const { id,nombre, imagen } = personaje;

        rowContainer.innerHTML += `
            <div class="col-12 col-md-4 col-lg-2 my-2">
          <div class="card h-100 shadow-sm card-heroe">
            <img
              src=${imagen}
              class="card-img-top"
              alt=${nombre}
            />
            <div class="card-body d-flex flex-column justify-content-between">
              <h5 class="card-title">${nombre}</h5>
              <button class="btn btn-danger btn-eliminar">Eliminar</button>

            </div>
          </div>
        </div>
        
        `;
    });
  }

  cargarPersonajes(personajes)

  rowContainer.addEventListener("click", (event) => {
    if (event.target.classList.contains("btn-eliminar")) {
      const columnaTarjeta = event.target.closest(".col-12");
      if(columnaTarjeta) {
        columnaTarjeta.remove();
      }
    }
  });