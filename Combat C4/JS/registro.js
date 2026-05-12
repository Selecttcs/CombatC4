document.getElementById('registerForm').addEventListener('submit', function(e) {
    e.preventDefault();

    // Obtener valores
    const nombre = this.querySelectorAll('input')[0].value;
    const email = this.querySelectorAll('input')[1].value;
    const pass1 = this.querySelectorAll('input')[2].value;
    const pass2 = this.querySelectorAll('input')[3].value;
    const terms = this.querySelector('input[type="checkbox"]').checked;

    // 1. Validar que las contraseñas coincidan
    if (pass1 !== pass2) {
        alert("¡Error de inteligencia! Las contraseñas no coinciden.");
        return;
    }

    // 2. Simular guardado en base de datos
    console.log("Registrando recluta:", { nombre, email });

    // 3. Feedback visual y redirección
    alert("Registro exitoso, recluta " + nombre + ". Proceda al inicio de sesión.");
    
    // Guardamos el nombre para saludarlo después (opcional)
    localStorage.setItem('user_name', nombre);
    
    window.location.href = 'login.html';
});