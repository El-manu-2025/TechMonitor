document.getElementById("contactForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const nombre = document.getElementById("nombre").value.trim();
  const correo = document.getElementById("correo").value.trim();
  const mensaje = document.getElementById("mensaje").value.trim();

  if (nombre === "" || correo === "" || mensaje === "") {
    alert("Por favor completa todos los campos.");
    return;
  }

  if (!correo.includes("@") || !correo.includes(".")) {
    alert("Ingresa un correo válido.");
    return;
  }

  console.log("Formulario validado correctamente:");
  console.log("Nombre:", nombre);
  console.log("Correo:", correo);
  console.log("Mensaje:", mensaje);

  alert("Formulario enviado correctamente. Simulación lista para futura API.");
  this.reset();
});
