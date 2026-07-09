const form = document.getElementById("registroForm");
const campos = form.querySelectorAll("input, select");
const password = document.getElementById("password");
const confirmarPassword = document.getElementById("confirmarPassword");

function validarPassword() {
  if (confirmarPassword.value !== "" && confirmarPassword.value !== password.value) {
    confirmarPassword.setCustomValidity("Las contraseñas no coinciden");
  } else {
    confirmarPassword.setCustomValidity("");
  }
}

function validarCampo(campo) {
  campo.classList.toggle("input-error", !campo.validity.valid);
  campo.classList.toggle("input-success", campo.validity.valid);
}

function mostrarError(campo) {
  const mensaje = document.getElementById(`error-${campo.id}`);

  if (mensaje) {
    mensaje.textContent = campo.validity.valid ? "" : campo.validationMessage;
  }
}

campos.forEach((campo) => {
  campo.addEventListener("input", () => {
    if (campo === password || campo === confirmarPassword) {
      validarPassword();
      validarCampo(confirmarPassword);

      if (confirmarPassword.validity.valid) {
        mostrarError(confirmarPassword);
      }
    }

    validarCampo(campo);

    if (campo.validity.valid) {
      mostrarError(campo);
    }
  });

  campo.addEventListener("focusout", () => {
    if (campo === password || campo === confirmarPassword) {
      validarPassword();
      validarCampo(confirmarPassword);
    }

    validarCampo(campo);
    mostrarError(campo);
  });
});


form.addEventListener("submit", (e) => {
  e.preventDefault();

  validarPassword();

  campos.forEach((campo) => {
    validarCampo(campo);
    mostrarError(campo);
  });

  if (form.checkValidity()) {
    const formData = {};

    campos.forEach((campo) => {
      formData[campo.name] = campo.type === "checkbox" ? campo.checked : campo.value;
    });

    console.table(formData);
  }
});


