let incidencias = JSON.parse(localStorage.getItem("incidencias")) || [];

const form = document.getElementById("form");
const lista = document.getElementById("lista");
const cancelarBtn = document.getElementById("cancelar");

function guardarDatos() {
  localStorage.setItem("incidencias", JSON.stringify(incidencias));
}

function mostrarIncidencias() {
  lista.innerHTML = "";

  incidencias.forEach(inc => {
    const li = document.createElement("li");

    li.innerHTML = `
      <strong>${inc.titulo}</strong><br>
      ${inc.descripcion}<br>
      <span class="estado">Estado: ${inc.estado}</span>
      <div class="acciones">
        <button class="btn-edit" onclick="editar(${inc.id})">Editar</button>
        <button class="btn-delete" onclick="eliminar(${inc.id})">Eliminar</button>
      </div>
    `;

    lista.appendChild(li);
  });
}

form.addEventListener("submit", function(e) {
  e.preventDefault();

  const id = document.getElementById("id").value;
  const titulo = document.getElementById("titulo").value;
  const descripcion = document.getElementById("descripcion").value;
  const estado = document.getElementById("estado").value;

  if (id) {
    const index = incidencias.findIndex(i => i.id == id);
    incidencias[index] = { id: Number(id), titulo, descripcion, estado };
    cancelarBtn.style.display = "none";
  } else {
    incidencias.push({
      id: Date.now(),
      titulo,
      descripcion,
      estado
    });
  }

  guardarDatos();
  mostrarIncidencias();
  form.reset();
  document.getElementById("id").value = "";
});

function editar(id) {
  const inc = incidencias.find(i => i.id === id);

  document.getElementById("id").value = inc.id;
  document.getElementById("titulo").value = inc.titulo;
  document.getElementById("descripcion").value = inc.descripcion;
  document.getElementById("estado").value = inc.estado;

  cancelarBtn.style.display = "inline-block";
}

cancelarBtn.addEventListener("click", function() {
  form.reset();
  document.getElementById("id").value = "";
  cancelarBtn.style.display = "none";
});

function eliminar(id) {
  incidencias = incidencias.filter(i => i.id !== id);
  guardarDatos();
  mostrarIncidencias();
}

mostrarIncidencias();
