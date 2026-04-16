fetch("jugadores.json")
  .then(response => response.json())
  .then(data => {

    const lista = document.getElementById("listaJugadores");
    const contenedor = document.getElementById("contenedor");

    data.jugadores.forEach(jugador => {

      // 👉 Crear elemento de lista
      let li = document.createElement("li");
      li.textContent = jugador.nombre + " - " + jugador.posicion;
      lista.appendChild(li);

      // 👉 Crear div
      let div = document.createElement("div");
      div.textContent = jugador.nombre + " juega de " + jugador.posicion;
      contenedor.appendChild(div);

    });

  });