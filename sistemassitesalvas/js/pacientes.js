  const apiURL = 'http://localhost:3333/pacientes';
  const tabla = document.getElementById('tabla-pacientes');
  const modal = document.getElementById('modal');
  const tituloModal = document.getElementById('modal-titulo');

  let modo = 'crear';
  let pacienteEditado = null;

  async function cargarPacientes() {
    tabla.innerHTML = '';
    const res = await fetch(apiURL);
    const pacientes = await res.json();
   
    pacientes.forEach(paciente => {
      const fila = document.createElement('tr');
      fila.innerHTML = `
        <td>${paciente.idpaciente}</td>
        <td>${paciente.nombres}</td>
        <td>${paciente.documento}</td>
        <td>${paciente.telefono}</td>
        <td>${paciente.correo}</td>
        <td>${paciente.direccion}</td>
        <td>
          <button class="btn-editar" onclick="abrirModalEditar(${paciente.documento})">✏️</button>
          <button class="btn-eliminar" onclick="eliminarPaciente(${paciente.idpaciente})">🗑️</button>
        </td>
      `;
      tabla.appendChild(fila);
    });
  }

  function abrirModalCrear() {
    modo = 'crear';
    pacienteEditado = null;
    tituloModal.textContent = 'Crear Paciente';
    limpiarFormulario();
    modal.style.display = 'flex';
  }

  async function abrirModalEditar(documento) {
    modo = 'editar';
    const res = await fetch(`${apiURL}/${documento}`);
    const paciente = await res.json();
    console.log(paciente,"editar")
    pacienteEditado = paciente.idpaciente;

    tituloModal.textContent = 'Editar Paciente';
    document.getElementById('nombre').value = paciente.nombres;
    document.getElementById('documento').value = paciente.documento;
    document.getElementById('telefono').value = paciente.telefono;
    document.getElementById('correo').value = paciente.correo;
    document.getElementById('direccion').value = paciente.direccion;

    modal.style.display = 'flex';
  }

  function cerrarModal() {
    modal.style.display = 'none';
  }

  function limpiarFormulario() {
    document.getElementById('nombre').value = '';
    document.getElementById('documento').value = '';
    document.getElementById('telefono').value = '';
    document.getElementById('correo').value = '';
    document.getElementById('direccion').value = '';
  }

async function guardarPaciente() {
  const nombres = document.getElementById('nombre').value;
  const documento = document.getElementById('documento').value;
  let telefono = document.getElementById('telefono').value;
  if(telefono && typeof telefono == "string"){
    if(telefono.length){
      telefono = telefono.slice(0,10); 
    }
  }
  const correo = document.getElementById('correo').value;
  const direccion = document.getElementById('direccion').value;

  const datos = {
    t1: documento,
    t2: nombres,
    t3: telefono,
    t4: correo,
    t5: direccion
  };

  if (modo === 'crear') {
    await fetch(apiURL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(datos)
    });
  } else if (modo === 'editar') {
    await fetch(`${apiURL}/editar/${pacienteEditado}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(datos)  // <== USAMOS MISMA ESTRUCTURA
    })
  }

  cerrarModal();
  cargarPacientes();
}

  async function eliminarPaciente(id) {
    const confirmar = confirm('¿Estás seguro de que deseas eliminar este paciente?');
    if (!confirmar) return;

    await fetch(`${apiURL}/${id}`, {
      method: 'DELETE'
    });

    cargarPacientes();
  }

  // Inicializa
  cargarPacientes();




