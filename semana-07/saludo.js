function saludo(nombre) {
  const hora = new Date(Date.now()).getHours();
  if (hora < 12) {
    return `Buenos días ${nombre}!`;
  } else if (hora < 19) {
    return `Buenas tardes ${nombre}!`;
  } else {
    return `Buenas noches ${nombre}!`;
  }
}

function validarNombre(nombre) {
  if (nombre.trim() !== "") {
    return true;
  } else {
    return false;
  }
}
